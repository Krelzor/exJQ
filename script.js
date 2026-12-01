$(document).ready(function () {
  $("#add").click(function (e) {
    e.preventDefault();
    let valor = $("#valor").val();
    $("#list").append(`
            <li>
                    <input class="check" type="checkbox">
                    <p class="item">${valor}</p>
                </li> 
            `);
    $("#valor").val("");
  });
  $("#list").on("click", ".item", function(){
    let check = $(this).parent().find(".check")
    check.prop("checked", !check.prop("checked"))
    check.trigger("change")
  })
  $("#list").on("change", ".check", function () {
    let texto = $(this).parent().find("p");
    texto.toggleClass("concluida", $(this).prop("checked"))
  });
});
