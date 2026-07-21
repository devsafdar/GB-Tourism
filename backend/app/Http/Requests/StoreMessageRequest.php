<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Validation rules for contact-form messages.
 */
class StoreMessageRequest extends FormRequest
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
            'name'    => ['required', 'string', 'min:2', 'max:255'],
            'email'   => ['required', 'email', 'max:255'],
            'phone'   => ['nullable', 'string', 'min:7', 'max:20'],
            'subject' => ['required', 'string', 'min:3', 'max:255'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ];
    }

    /**
     * Custom error messages for validation rules.
     */
    public function messages(): array
    {
        return [
            'name.required'    => 'Name is required.',
            'name.min'         => 'Name must be at least 2 characters.',
            'email.required'   => 'Email address is required.',
            'email.email'      => 'Please provide a valid email address.',
            'subject.required' => 'Subject is required.',
            'subject.min'      => 'Subject must be at least 3 characters.',
            'message.required' => 'Message is required.',
            'message.min'      => 'Message must be at least 10 characters.',
        ];
    }
}
