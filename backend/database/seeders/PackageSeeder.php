<?php

namespace Database\Seeders;

use App\Models\Package;
use Illuminate\Database\Seeder;

/**
 * PackageSeeder
 *
 * Seeds 6 real tour packages for GB Tourism.
 * Prices are in USD for international compatibility.
 */
class PackageSeeder extends Seeder
{
    public function run(): void
    {
        $packages = [
            [
                'title'       => 'Hunza Valley Explorer',
                'description' => 'Explore the breathtaking Hunza Valley with visits to Baltit Fort, Altit Fort, Eagle\'s Nest viewpoint, Attabad Lake boat ride, and Khunjerab Pass. Includes comfortable guesthouse accommodation, all meals, and expert local guide. Perfect for first-time visitors.',
                'price'       => 350.00,
                'duration'    => '5 Days / 4 Nights',
                'image'       => 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'title'       => 'Fairy Meadows & Nanga Parbat Base Camp Trek',
                'description' => 'An adventurous trek to the base camp of Nanga Parbat, the world\'s ninth highest peak. The journey includes a jeep ride to Raikot Bridge, a scenic hike through pine forests, and camping under the stars with jaw-dropping views of the 8,126 m giant.',
                'price'       => 280.00,
                'duration'    => '4 Days / 3 Nights',
                'image'       => 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'title'       => 'K2 Base Camp & Skardu Adventure',
                'description' => 'The ultimate mountaineering adventure — trek to K2 Base Camp via the Baltoro Glacier. Includes acclimatisation days in Skardu, a visit to Concordia (the "Throne of the Mountain Gods"), Broad Peak, and Gasherbrum views. For experienced trekkers.',
                'price'       => 1200.00,
                'duration'    => '18 Days / 17 Nights',
                'image'       => 'https://images.unsplash.com/photo-1622293612604-6e2bb0a47d6d?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'title'       => 'Deosai Plains Wildlife Safari',
                'description' => 'Drive across the world\'s second highest plateau — Deosai National Park. Spot Himalayan brown bears, snow leopards, golden marmots, and rare birds. Visit Sheosar Lake and camp overnight on the vast plateau under a blanket of stars.',
                'price'       => 220.00,
                'duration'    => '3 Days / 2 Nights',
                'image'       => 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'title'       => 'Karakoram Highway Grand Tour',
                'description' => 'Drive the legendary Karakoram Highway — one of the world\'s greatest road journeys. Covers Islamabad, Abbottabad, Besham, Chilas, Gilgit, Hunza, and Khunjerab Pass at the Chinese border. See Nanga Parbat, Rakaposhi, and spectacular river gorges.',
                'price'       => 490.00,
                'duration'    => '8 Days / 7 Nights',
                'image'       => 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'title'       => 'Naltar Valley Lakes & Ski Tour',
                'description' => 'Discover Naltar\'s magical multicoloured lakes — Naltar Lake glimmers in shades of emerald, blue, and turquoise. In winter, enjoy skiing at Pakistan\'s only ski resort. Includes forest walks, jeep safari, and cultural experiences with local Shina communities.',
                'price'       => 195.00,
                'duration'    => '3 Days / 2 Nights',
                'image'       => 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
            ],
        ];

        foreach ($packages as $pkg) {
            Package::updateOrCreate(['title' => $pkg['title']], $pkg);
        }

        $this->command->info('✓ ' . count($packages) . ' packages seeded.');
    }
}
