$(document).ready(function(){

	$("#search_date option[value='all']").attr('selected','selected');
    $("#search_key option[value='content']").attr('selected','selected');
	$("#search_key option[value='content']").text('아티스트명');
    $("#search_key option[value='writer_name']").remove();
    $("#search_key option[value='nick_name']").remove();
    $("#search_key option[value='member_id']").remove();
    $("#search_key option[value='subject']").remove();
});