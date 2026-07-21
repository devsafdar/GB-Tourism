<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Destination Model
 *
 * Tourist destinations in Gilgit-Baltistan.
 * One destination → many bookings.
 *
 * @property int         $id
 * @property string      $name
 * @property string      $description
 * @property string      $location
 * @property string|null $image
 */
class Destination extends Model
{
    protected $fillable = [
        'name',
        'description',
        'location',
        'image',
    ];

    // ── Relationships ─────────────────────────────────────────────────────────

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
