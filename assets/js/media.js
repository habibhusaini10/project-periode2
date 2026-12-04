const $template = $('#grid-image');
const IMAGES = Array.from(
    { length: 114 },
    (_, i) => `../assets/images/media/img-${i + 2}.jpeg`
);


function renderImage(src    ) {
    const $image = $($template.prop('content')).clone();

    $image.find("#img-source").attr("src", src)

    return $image
}

$('#media-grid').append(IMAGES.map(renderImage))