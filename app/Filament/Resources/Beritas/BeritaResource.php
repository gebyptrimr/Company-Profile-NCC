<?php

namespace App\Filament\Resources\Beritas;

use App\Models\Berita;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\DateTimePicker;
use Filament\Tables\Table;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\IconColumn;
use Filament\Actions\EditAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Illuminate\Support\Str;

class BeritaResource extends Resource
{
    protected static ?string $model = Berita::class;
    protected static ?string $navigationLabel = 'Berita & Publikasi';
    protected static ?string $pluralModelLabel = 'Berita & Publikasi';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('judul')
                ->required()
                ->live(onBlur: true)
                ->afterStateUpdated(fn ($state, $set) => $set('slug', Str::slug($state))),

            TextInput::make('slug')
                ->required()
                ->unique(ignoreRecord: true),

            Select::make('kategori')
                ->options([
                    'berita' => 'Berita',
                    'publikasi' => 'Publikasi',
                ])
                ->required(),

            Textarea::make('ringkasan')
                ->rows(3)
                ->columnSpanFull(),

            FileUpload::make('thumbnail')
                ->image()
                ->disk('public')
                ->directory('berita')
                ->visibility('public')
                ->columnSpanFull(),

            RichEditor::make('konten')
                ->required()
                ->columnSpanFull(),

            Toggle::make('is_published')
                ->label('Publish'),

            DateTimePicker::make('published_at')
                ->label('Tanggal Publish'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            ImageColumn::make('thumbnail'),
            TextColumn::make('judul')->searchable()->limit(50),
            TextColumn::make('kategori'),
            IconColumn::make('is_published')->boolean()->label('Published'),
            TextColumn::make('published_at')->dateTime()->sortable(),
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
            'index' => Pages\ListBeritas::route('/'),
            'create' => Pages\CreateBerita::route('/create'),
            'edit' => Pages\EditBerita::route('/{record}/edit'),
        ];
    }
}