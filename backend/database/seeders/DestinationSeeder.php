<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;

/**
 * DestinationSeeder
 *
 * Seeds 8 real Gilgit-Baltistan destinations with descriptions,
 * locations, and Unsplash image URLs.
 */
class DestinationSeeder extends Seeder
{
    public function run(): void
    {
        $destinations = [
            [
                'name'        => 'Hunza Valley',
                'description' => 'One of the most breathtaking valleys in the world, Hunza is famous for its terraced fields, apricot orchards, ancient forts, and spectacular views of Rakaposhi, Ultar Sar, and Lady Finger peaks. The valley offers a perfect blend of natural beauty and rich Burusho culture.',
                'location'    => 'Hunza District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Fairy Meadows',
                'description' => 'Located at the base of Nanga Parbat — the ninth highest mountain in the world — Fairy Meadows is a lush green plateau offering one of the most stunning camping sites in Pakistan. The area is accessible by a jeep track and a short trek.',
                'location'    => 'Diamer District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Attabad Lake',
                'description' => 'A stunning turquoise lake formed in 2010 after a massive landslide. Today it is one of the most visited tourist attractions in GB, offering boat rides, jet skiing, and panoramic views of the surrounding mountains draped in dramatic colours.',
                'location'    => 'Hunza District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Skardu',
                'description' => 'The gateway to K2 and several other 8000m peaks, Skardu is a high-altitude desert town surrounded by towering mountains. It features the cold Katpana Desert, Shangrila Resort, Kachura Lakes, and serves as the base for Baltoro Glacier expeditions.',
                'location'    => 'Skardu District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1622293612604-6e2bb0a47d6d?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Deosai National Park',
                'description' => 'Known as the "Land of Giants", Deosai is one of the highest plateaus in the world at 4,114 m. It is a wildlife sanctuary home to the Himalayan brown bear, snow leopard, Tibetan wolves, and thousands of wildflowers. A must-visit for nature lovers.',
                'location'    => 'Skardu District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Naltar Valley',
                'description' => 'A hidden gem known for its multicoloured alpine lakes — Naltar Lake shimmers in shades of blue, green, and emerald. The valley also hosts Pakistan\'s only ski resort and offers spectacular trekking routes through dense pine forests.',
                'location'    => 'Gilgit District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Khunjerab Pass',
                'description' => 'At 4,693 m above sea level, Khunjerab Pass is the highest paved international border crossing in the world, connecting Pakistan and China via the Karakoram Highway. The surrounding national park is home to snow leopards, Marco Polo sheep, and Himalayan ibex.',
                'location'    => 'Hunza District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
            ],
            [
                'name'        => 'Shigar Valley',
                'description' => 'Often called the "Land of Joy", Shigar Valley is known for its ancient Shigar Fort (now a luxury hotel), crystal rivers, walnut trees, and proximity to the world\'s highest peaks. The valley offers a serene escape with rich Balti cultural heritage.',
                'location'    => 'Skardu District, Gilgit-Baltistan',
                'image'       => 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
            ],
        ];

        foreach ($destinations as $dest) {
            Destination::updateOrCreate(['name' => $dest['name']], $dest);
        }

        $this->command->info('✓ ' . count($destinations) . ' destinations seeded.');
    }
}
