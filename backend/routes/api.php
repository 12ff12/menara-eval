<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EmployeeController;

// Public routes
Route::post('/verify-matricule', [AuthController::class, 'verifyMatricule']);
Route::post('/verify-code', [AuthController::class, 'verifyCode'])->name('login');


// Protected routes empolye routes
Route::middleware(['auth:sanctum', 'api',"employeOnly"])->group(function () {
    Route::post('/availabletest', [EmployeeController::class, 'availableTest']);
    Route::post('/getResults', [EmployeeController::class, 'getResults']);
    Route::post("/yourclassrooms", [EmployeeController::class, 'yourClassrooms']);
    Route::post("/findroom", [EmployeeController::class, 'findRoom']);
    Route::post("/gettest", [EmployeeController::class, 'gettest']);
    Route::post("/submit-answers", [EmployeeController::class, 'submitAnswers']);
    Route::post("/submit-formateurtest", [EmployeeController::class, 'submitformateurtest']);
    Route::delete("/quitclassroom/{id}", [EmployeeController::class, 'quitclassroom'])
    ->where('id', '[0-9]+');  // Ensure the parameter is numeric
    Route::post("/logout", [EmployeeController::class, 'logout']);
});
Route::get('/test-mail', function() {
    Mail::raw('Hello Mailtrap!', function($message) {
        $message->to('test@example.com')
                ->subject('Test Email');
    });
    return 'Mail sent';
});

