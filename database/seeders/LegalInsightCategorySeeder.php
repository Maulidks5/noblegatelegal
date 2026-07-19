<?php
namespace Database\Seeders;
use App\Models\LegalInsightCategory;
use Illuminate\Database\Seeder;
class LegalInsightCategorySeeder extends Seeder
{
    public function run(): void
    {
        $items=['business-company'=>['Business & Company Law','Sheria za Biashara na Kampuni'],'land-property'=>['Land & Property','Ardhi na Mali'],'employment'=>['Employment & Labour','Ajira na Mahusiano Kazini'],'immigration'=>['Immigration & Permits','Uhamiaji na Vibali'],'tax'=>['Tax','Kodi'],'investment'=>['Investment','Uwekezaji'],'family-inheritance'=>['Family & Inheritance','Familia na Mirathi'],'contracts'=>['Contracts','Mikataba'],'dispute-resolution'=>['Dispute Resolution','Utatuzi wa Migogoro']];
        foreach($items as $slug=>$names){$category=LegalInsightCategory::firstOrCreate(['slug'=>$slug],['is_active'=>true]);foreach(['en','sw'] as $index=>$locale)$category->translations()->updateOrCreate(['locale'=>$locale],['name'=>$names[$index]]);}
    }
}
