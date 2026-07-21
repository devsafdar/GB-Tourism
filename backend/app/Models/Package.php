<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Package Model
 *
 * Tour packages offered by GB Tourism.
 * One package → many bookings.
 *
 * @property int         $id
 * @property string      $title
 * @property string      $description
 * @property float       $price
 * @property string      $duration   e.g. "5 Days / 4 Nights"
 * @property string|null $image
 */
class Package extends Model
{
    protected $fillable = [
        'title',
        'description',
        'price',
        'duration',
        'image',
    ];

    protected $casts = [
        'price' => 'decimal:2',
    ];

    // ── Relationships ─────────────────────────────────────────────────────────

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
