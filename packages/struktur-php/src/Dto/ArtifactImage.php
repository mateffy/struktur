<?php

declare(strict_types=1);

namespace Mateffy\Struktur\Dto;

final readonly class ArtifactImage
{
    /**
     * An image extracted from the document body.
     */
    public const string TYPE_EMBEDDED = 'embedded';

    /**
     * A render of a page.
     */
    public const string TYPE_SCREENSHOT = 'screenshot';

    /**
     * A generated contact sheet of the extracted images. The parser adds it when
     * `ParseRequest::$images` is set and the overview is not disabled.
     */
    public const string TYPE_OVERVIEW = 'overview';

    /**
     * @param array<string, mixed> $raw
     */
    public function __construct(
        public string $type,
        public ?string $url = null,
        public ?string $base64 = null,
        public ?string $text = null,
        public ?int $width = null,
        public ?int $height = null,
        public ?string $imageType = null,
        public ?string $virtualPath = null,
        public array $raw = [],
    ) {
    }

    /**
     * Build an image from the CLI's JSON.
     *
     * The CLI may report a page render's size as a fraction (for example
     * `1979.98` for a PDF page with a non-integer point size), so the width and
     * the height are rounded to whole pixels.
     *
     * @param array<string, mixed> $data
     */
    public static function fromArray(array $data): self
    {
        return new self(
            type: $data['type'],
            url: $data['url'] ?? null,
            base64: $data['base64'] ?? null,
            text: $data['text'] ?? null,
            width: self::pixels($data['width'] ?? null),
            height: self::pixels($data['height'] ?? null),
            imageType: $data['imageType'] ?? null,
            virtualPath: $data['virtualPath'] ?? null,
            raw: $data,
        );
    }

    private static function pixels(mixed $value): ?int
    {
        return is_int($value) || is_float($value) || (is_string($value) && is_numeric($value))
            ? (int) round((float) $value)
            : null;
    }

    /**
     * The address of this image inside the document, for example
     * `/images/artifact-abc-page-2-image-1.png`. Use it to identify an image in a
     * later request; do not use it as a file name.
     */
    public function __toString(): string
    {
        return $this->virtualPath ?? ($this->type . ' image');
    }
}
