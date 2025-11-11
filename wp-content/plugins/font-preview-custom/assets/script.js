jQuery(document).ready(function($) {
    const nameInput = $('#fontInput');
    const colorInputs = $('input[name="fontColor"]');
    const fontBoxes = $('.font-box');
    const addToCartBtn = $('.single_add_to_cart_button');
    const hiddenName = $('#custom_name_input');
    const hiddenColor = $('#custom_color_input');
    const hiddenFont = $('#custom_font_input');

    let selectedFont = null;
    let selectedColor = null;

    // Disable tombol awal
    addToCartBtn.prop('disabled', true).addClass('disabled');

    // Fungsi validasi
    function validateInputs() {
        const nameFilled = nameInput.val().trim().length > 0;
        const colorSelected = selectedColor !== null;
        const fontSelected = selectedFont !== null;

        if (nameFilled && colorSelected && fontSelected) {
            addToCartBtn.prop('disabled', false).removeClass('disabled');
        } else {
            addToCartBtn.prop('disabled', true).addClass('disabled');
        }

        // Simpan ke hidden input
        hiddenName.val(nameInput.val());
        hiddenColor.val(selectedColor);
        hiddenFont.val(selectedFont);
    }

    // Input nama
    nameInput.on('input', function() {
        $('.font-box').text($(this).val() || 'Preview');
        validateInputs();
    });

    // Pilih warna
    colorInputs.on('change', function() {
        selectedColor = $(this).val();
        $('.font-box').css('color', selectedColor === 'gold' ? '#d4af37' : '#c0c0c0');
        validateInputs();
    });

    // Pilih font
    fontBoxes.on('click', function() {
        fontBoxes.removeClass('selected');
        $(this).addClass('selected');
        selectedFont = $(this).data('font');
        validateInputs();
    });
});
