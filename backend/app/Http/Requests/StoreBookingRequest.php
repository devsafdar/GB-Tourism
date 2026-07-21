<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Validation rules for creating a new booking.
 */
class StoreBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // Public endpoint — no auth required
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'full_name'         => ['required', 'string', 'min:3', 'max:255'],
            'email'             => ['required', 'email', 'max:255'],
            'contact_number'    => ['required', 'string', 'min:7', 'max:20'],
            'number_of_persons' => ['required', 'integer', 'min:1', 'max:100'],
            'travel_date'       => ['required', 'date', 'after_or_equal:today'],
            'stay_days'         => ['required', 'integer', 'min:1', 'max:365'],
            'package_id'        => ['required', 'exists:packages,id'],
            'destination_id'    => ['required', 'exists:destinations,id'],
            'additional_notes'  => ['nullable', 'string', 'max:2000'],
        ];
    }

    /**
     * Custom error messages for validation rules.
     */
    public function messages(): array
    {
        return [
            'full_name.required'         => 'Full name is required.',
            'full_name.min'              => 'Full name must be at least 3 characters.',
            'email.required'             => 'Email address is required.',
            'email.email'                => 'Please provide a valid email address.',
            'contact_number.required'    => 'Contact number is required.',
            'number_of_persons.required' => 'Number of persons is required.',
            'number_of_persons.min'      => 'At least 1 person is required.',
            'travel_date.required'       => 'Travel date is required.',
            'travel_date.after_or_equal' => 'Travel date cannot be in the past.',
            'stay_days.required'         => 'Number of days is required.',
            'stay_days.min'              => 'Stay must be at least 1 day.',
            'package_id.required'        => 'Please select a package.',
            'package_id.exists'          => 'Selected package does not exist.',
            'destination_id.required'    => 'Please select a destination.',
            'destination_id.exists'      => 'Selected destination does not exist.',
        ];
    }
}
