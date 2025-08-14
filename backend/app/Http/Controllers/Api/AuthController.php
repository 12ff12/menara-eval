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

class AuthController extends Controller
{
    
    public function verifyMatricule(Request $request) {
        $request->validate([
            'matricule' => 'required|string'
        ]);

        


        try {
            $employee = Employee::where('matricule', $request->matricule)
                ->first();
           
            if (!$employee) {
                return response()->json([
                    'message' => 'Employee not found',
                    'success' => false
                ], 404);
            }
            $sendto = $employee->email;

            // Delete any existing verification codes for this employee
            VerificationCode::where('user_matricule', $employee->matricule)
            ->delete();
            VerificationCode::where('expires_at', '<', now())
            ->delete();
            // Generate a 6-digit verification code
            $code = (int)str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
            
            // Create verification code record with 15 minutes expiration
            VerificationCode::create([
                'user_matricule' => $employee->matricule,
                'code' => $code,
                'expires_at' => now()->addMinutes(15)
            ]);

            // Send email with verification code
            try {
                Mail::to($sendto)
                    ->send(new myemail($code));
            } catch (\Exception $e) {
                // Log the error but continue with the response
                \Log::error('Failed to send verification email: ' . $e->getMessage());
                // Still return success since the code was generated and stored
                return response()->json([
                    'message' => 'Verification code has been generated. Please check your email.',
                    'success' => true
                ]);
            }

            return response()->json([
                'message' => 'Verification code has been sent to your email',
                'success' => true
            ]);

        } catch (\Exception $e) {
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
