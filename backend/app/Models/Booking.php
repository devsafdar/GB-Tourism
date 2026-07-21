<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Booking Model
 *
 * Customer tour booking request.
 * Belongs to one Package and one Destination.
 *
 * @property int         $id
 * @property string      $full_name
 * @property string      $email
 * @property string      $contact_number
 * @property int         $number_of_persons
 * @property \Carbon\Carbon $travel_date
 * @property int         $stay_days
 * @property int         $package_id
 * @property int         $destination_id
 * @property string|null $additional_notes
 * @property string      $status   Pending|Approved|Rejected
 */
class Booking extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'contact_number',
        'number_of_persons',
        'travel_date',
        'stay_days',
        'package_id',
        'destination_id',
        'additional_notes',
        'status',
    ];

    protected $casts = [
        'travel_date'       => 'date:Y-m-d',
        'number_of_persons' => 'integer',
        'stay_days'         => 'integer',
    ];

    // ── Relationships ─────────────────────────────────────────────────────────

    public function package(): BelongsTo
    {
        return $this->belongsTo(Package::class);
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }
}
