$(function () {
  var includes = $('[data-include]')
  
  $.each(includes, function () {
    $(this).load($(this).data('include'))
  })
})
