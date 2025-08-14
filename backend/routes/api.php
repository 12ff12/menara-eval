<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EmployeeController;

// Public routes
Route::post('/verify-matricule', [AuthController::class, 'verifyMatricule']);
Route::post('/verify-code', [AuthController::class, 'verifyCode'])->name('login');


// Protected routes
Route::middleware(['auth:sanctum', 'api'])->group(function () {
    Route::post('/availabletest', [EmployeeController::class, 'availableTest']);
    Route::post('/getResults', [EmployeeController::class, 'getResults']);
    Route::post("/yourclassrooms", [EmployeeController::class, 'yourClassrooms']);
    Route::post("/findroom", [EmployeeController::class, 'findRoom']);
    Route::post("/gettest", [EmployeeController::class, 'gettest']);
    Route::post("/submit-answers", [EmployeeController::class, 'submitAnswers']);
    Route::post("/logout", [EmployeeController::class, 'logout']);
});

Route::get("/test",function(){
return response()->json(
[
    'message'=>"api correct"
]
);
});