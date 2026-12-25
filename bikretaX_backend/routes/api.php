<?php

use App\Http\Controllers\Central\Auth\LoginController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// Public routes
Route::prefix('central')->group(function () {
    Route::post('/login', [LoginController::class, 'login']);
});

Route::middleware('auth:sanctum')->prefix('central')->group(function () {
    // Protected routes for authenticated users
    Route::get('/dashboard', function () {
        return response()->json(['message' => 'Welcome to the Central Dashboard!']);
    });
});
