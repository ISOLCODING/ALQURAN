<?php

namespace App\Filament\Resources\Ayats\Pages;

use App\Filament\Resources\Ayats\AyatResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListAyats extends ListRecords
{
    protected static string $resource = AyatResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
