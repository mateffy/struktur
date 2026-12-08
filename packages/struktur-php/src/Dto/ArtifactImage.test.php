<?php

use Mateffy\Struktur\Dto\ArtifactImage;

describe('ArtifactImage', function () {
    it('constructs with all properties', function () {
        $image = new ArtifactImage(
            type: 'image',
            url: 'https://example.com/img.png',
            base64: 'base64string',
            text: 'alt text',
            width: 800,
            height: 600,
            imageType: 'png',
            raw: ['extra' => 'data'],
        );

        expect($image->type)->toBe('image');
        expect($image->url)->toBe('https://example.com/img.png');
        expect($image->base64)->toBe('base64string');
        expect($image->text)->toBe('alt text');
        expect($image->width)->toBe(800);
        expect($image->height)->toBe(600);
        expect($image->imageType)->toBe('png');
        expect($image->raw)->toBe(['extra' => 'data']);
    });

    it('constructs with defaults', function () {
        $image = new ArtifactImage(type: 'image');

        expect($image->type)->toBe('image');
        expect($image->url)->toBeNull();
        expect($image->base64)->toBeNull();
        expect($image->text)->toBeNull();
        expect($image->width)->toBeNull();
        expect($image->height)->toBeNull();
        expect($image->imageType)->toBeNull();
        expect($image->raw)->toBe([]);
    });

    it('constructs with empty string values', function () {
        $image = new ArtifactImage(type: '', url: '', base64: '', text: '', imageType: '');

        expect($image->type)->toBe('');
        expect($image->url)->toBe('');
        expect($image->base64)->toBe('');
        expect($image->text)->toBe('');
        expect($image->imageType)->toBe('');
    });
    it('rounds a fractional page render size to whole pixels', function () {
        $image = ArtifactImage::fromArray([
            'type' => ArtifactImage::TYPE_SCREENSHOT,
            'width' => 1400,
            'height' => 1979.98,
            'virtualPath' => '/screenshots/page-1.png',
        ]);

        expect($image->width)->toBe(1400);
        expect($image->height)->toBe(1980);
        expect($image->virtualPath)->toBe('/screenshots/page-1.png');
        expect($image->raw['height'])->toBe(1979.98);
    });

    it('keeps a missing or non-numeric size empty', function () {
        $image = ArtifactImage::fromArray(['type' => ArtifactImage::TYPE_EMBEDDED, 'width' => null, 'height' => 'auto']);

        expect($image->width)->toBeNull();
        expect($image->height)->toBeNull();
    });
});
