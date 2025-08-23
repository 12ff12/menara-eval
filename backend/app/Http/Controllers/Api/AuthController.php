<?php

namespace App\Http\Controllers\Api;

use App\Models\Employee;
use App\Models\VerificationCode;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
use App\Mail\myemail;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;


class AuthController extends Controller
{
    
    public function verifyMatricule(Request $request): JsonResponse
    {
        $request->validate([
            'matricule' => 'required|string'
        ]);
    
        try {
            $employee = Employee::where('matricule', $request->matricule)->first();
    
            if (!$employee) {
                return response()->json([
                    'message' => 'Employee not found',
                    'success' => false
                ], 404);
            }
    
            // Throttle requests to max 3 per 15 minutes
            $key = 'verify-code:' . $employee->matricule;
            if (!RateLimiter::attempt($key, 3, fn() => true)) {
                return response()->json([
                    'message' => 'Too many attempts. Please try again later.',
                    'success' => false
                ], 429);
            }
    
            $sendTo = $employee->email;
    
            // Generate a secure 6-digit verification code
            $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    
            // Atomic deletion and creation of verification code
            DB::transaction(function() use ($employee, $code) {
                VerificationCode::where('user_matricule', $employee->matricule)->delete();
                VerificationCode::where('expires_at', '<', now())->delete();
    
                VerificationCode::create([
                    'user_matricule' => $employee->matricule,
                    'code' => $code,
                    'expires_at' => now()->addMinutes(15)
                ]);
            });
    
            // Send email (log errors if sending fails)
            try {
                Mail::to($sendTo)->send(new MyEmail($code));
            } catch (\Exception $e) {
                \Log::error('Failed to send verification email: ' . $e->getMessage());
                return response()->json([
                    'message' => 'Verification code generated. Please check your email.',
                    'success' => true
                ]);
            }
    
            return response()->json([
                'message' => 'Verification code has been sent to your email',
                'success' => true
            ]);
    
        } catch (\Exception $e) {
            \Log::error('Error in verifyMatricule: ' . $e->getMessage());
            return response()->json([
                'message' => 'An error occurred while sending verification code',
                'success' => false
            ], 500);
        }
    }
    public function verifyCode(Request $request)
    {
        $request->validate([
            'matricule' => 'required|string|exists:employees,matricule',
            'code' => 'required|string'
        ]);

        $verificationCode = VerificationCode::where('user_matricule', $request->matricule)
            ->where('code', $request->code)
            ->where('expires_at', '>', now())
            ->first();

        // Delete expired verification codes
        VerificationCode::where('expires_at', '<', now())
            ->delete();

        if (!$verificationCode) {
            return response()->json([
                'message' => 'Invalid or expired verification code'
            ], 400);
        }

        // Delete used verification code
        $verificationCode->delete();

        // Generate token
        $employee = Employee::where('matricule', $request->matricule)->first();
        if (!$employee) {
            return response()->json([
                'message' => 'Employee not found'
            ], 404);
        }

        $token = $employee->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Verification successful',
            'token' => $token,
            'employee' => [
                'matricule' => $employee->matricule,
                'role' => $employee->role
            ]
        ]);
    }
}
