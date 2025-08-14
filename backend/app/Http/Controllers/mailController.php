<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\Mail;
use App\Mail\myemail;
use App\Mail\Code;

class MailController extends Controller
{
    public function sendmail()
    {
        try {
            $code = 4546;
            $sendto = "hassayabdou55@gmail.com";
            Mail::to($sendto)
                ->send(new myemail($code));

            return response()->json([
                'message' => 'Email sent successfully'
            ]);
        } catch (Exception $th) {
            \Log::error("Error sending email: " . $th->getMessage());
            return response()->json([
                'message' => 'Error sending email'
            ], 500);
        }
    }
}