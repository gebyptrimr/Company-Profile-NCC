<?php

namespace App\Filament\Resources\Kontaks;

use App\Models\Kontak;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Tables\Table;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\IconColumn;
use Filament\Actions\EditAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;

class KontakResource extends Resource
{
    protected static ?string $model = Kontak::class;
    protected static ?string $navigationLabel = 'Pesan Masuk';
    protected static ?string $pluralModelLabel = 'Pesan Masuk';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('nama')->disabled(),
            TextInput::make('email')->disabled(),
            TextInput::make('subjek')->disabled(),
            Textarea::make('pesan')->disabled()->rows(5)->columnSpanFull(),
            Toggle::make('is_read')->label('Sudah Dibaca'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            TextColumn::make('nama')->searchable(),
            TextColumn::make('email'),
            TextColumn::make('subjek')->limit(40),
            IconColumn::make('is_read')->boolean()->label('Dibaca'),
            TextColumn::make('created_at')->dateTime()->sortable()->label('Diterima'),
        ])
        ->actions([
            EditAction::make(),
            DeleteAction::make(),
        ])
        ->bulkActions([
            BulkActionGroup::make([
                DeleteBulkAction::make(),
            ]),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListKontaks::route('/'),
            'create' => Pages\CreateKontak::route('/create'),
            'edit' => Pages\EditKontak::route('/{record}/edit'),
        ];
    }
}