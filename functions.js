(function ($) {

	"use strict";
	
	/* ==============================================
	Preload
	=============================================== */
	$(window).on("load", function () { 
		$('[data-loader="circle-side"]').fadeOut(); 
		$('#preloader').delay(350).fadeOut('slow'); 
		$('body').delay(350).css({'overflow': 'visible'});
		$('#animate_intro').addClass('animated fadeInUp');
	})

	 
 
 

})(window.jQuery); // JavaScript Document