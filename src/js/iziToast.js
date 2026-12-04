/*! iziToast v1.6.0 | by Marcelo Dolza */

(function (root, factory) {
	if(typeof define === 'function' && define.amd) {
		define([], factory(root));
	} else if(typeof exports === 'object') {
		module.exports = factory(root);
	} else {
		root.iziToast = factory(root);
	}
})(typeof global !== 'undefined' ? global : window || this.window || this.global, function (root) {

	'use strict';

	//
	// Variables
	//
	var $iziToast = {},
		PLUGIN_NAME = 'iziToast',
		POSITIONS = ['bottomRight','bottomLeft','bottomCenter','topRight','topLeft','topCenter','center'],
		THEMES = {
			info: {
				color: 'blue',
				icon: 'ico-info'
			},
			success: {
				color: 'green',
				icon: 'ico-success'
			},
			warning: {
				color: 'orange',
				icon: 'ico-warning'
			},
			error: {
				color: 'red',
				icon: 'ico-error'
			},
			question: {
				color: 'yellow',
				icon: 'ico-question'
			}
		},
		MOBILEWIDTH = 568,
		CONFIG = {},
		LISTENERS = {},
		noop = function () {};

	$iziToast.children = {};

	var isMobile = function() {
		return window.innerWidth <= MOBILEWIDTH;
	};

	var addListener = function(ref, target, type, handler, options) {
		target.addEventListener(type, handler, options);
		(LISTENERS[ref] = LISTENERS[ref] || []).push(function() {
			target.removeEventListener(type, handler, options);
		});
	};

	var removeListeners = function(ref) {
		forEach(LISTENERS[ref], function(remove) {
			remove();
		});
		delete LISTENERS[ref];
	};

	// Default settings
	var defaults = {
		id: null, 
		class: '',
		title: '',
		titleColor: '',
		titleSize: '',
		titleLineHeight: '',
		message: '',
		messageColor: '',
		messageSize: '',
		messageLineHeight: '',
		backgroundColor: '',
		theme: 'light', // dark
		color: '', // blue, red, green, yellow
		icon: '',
		iconText: '',
		iconColor: '',
		iconUrl: null,
		image: '',
		imageWidth: 50,
		maxWidth: null,
		zindex: null,
		layout: 1,
		balloon: false,
		close: true,
		closeOnEscape: false,
		closeOnClick: false,
		displayMode: 0,
		position: 'bottomRight', // bottomRight, bottomLeft, topRight, topLeft, topCenter, bottomCenter, center
		target: '',
		targetFirst: true,
		timeout: 5000,
		rtl: false,
		animateInside: true,
		drag: true,
		pauseOnHover: true,
		resetOnHover: false,
		progressBar: true,
		progressBarColor: '',
		progressBarEasing: 'linear',
		overlay: false,
		overlayClose: false,
		overlayColor: 'rgba(0, 0, 0, 0.6)',
		transitionIn: 'fadeInUp', // bounceInLeft, bounceInRight, bounceInUp, bounceInDown, fadeIn, fadeInDown, fadeInUp, fadeInLeft, fadeInRight, flipInX
		transitionOut: 'fadeOut', // fadeOut, fadeOutUp, fadeOutDown, fadeOutLeft, fadeOutRight, flipOutX
		transitionInMobile: 'fadeInUp',
		transitionOutMobile: 'fadeOutDown',
		buttons: [],
		inputs: [],
		onOpening: noop,
		onOpened: noop,
		onClosing: noop,
		onClosed: noop,
		onClick: noop
	};


	//
	// Methods
	//


		var addClasses = function(node, value, prefix) {
		forEach(String(value || '').split(/\s+/), function(name) {
			if(name){
				node.classList.add((prefix || '') + name);
			}
		});
	};

	var removeClasses = function(node, value) {
		forEach(String(value || '').split(/\s+/), function(name) {
			if(name){
				node.classList.remove(name);
			}
		});
	};

		var cssSize = function(value) {
		return isNaN(value) ? value : value + 'px';
	};

	var toText = function(value) {
		return value === null || value === undefined ? '' : String(value);
	};

	var runCallback = function(callback, args) {
		if(typeof callback === 'function'){
			callback.apply(null, args);
		}
	};

	

	var removeNode = function(node) {
		if(node && node.parentNode) {
			node.parentNode.removeChild(node);
		}
	};

	var dispatch = function(name, detail) {
		var event;
		try {
			if(typeof window.CustomEvent === 'function') {
				event = new window.CustomEvent(PLUGIN_NAME + '-' + name, {detail: detail, bubbles: true, cancelable: true});
			} else {
				event = document.createEvent('CustomEvent');
				event.initCustomEvent(PLUGIN_NAME + '-' + name, true, true, detail);
			}
			document.dispatchEvent(event);
		} catch(ex) {
			console.warn(ex);
		}
	};

	/**
	 * A simple forEach() implementation for Arrays, Objects and NodeLists
	 * @private
	 * @param {Array|Object|NodeList} collection Collection of items to iterate
	 * @param {Function} callback Callback function for each iteration
	 * @param {Array|Object|NodeList} scope Object/NodeList/Array that forEach is iterating over (aka `this`)
	 */
	var forEach = function (collection, callback, scope) {
		if(Object.prototype.toString.call(collection) === '[object Object]') {
			for (var prop in collection) {
				if(Object.prototype.hasOwnProperty.call(collection, prop)) {
					callback.call(scope, collection[prop], prop, collection);
				}
			}
		} else {
			if(collection){
				for (var i = 0, len = collection.length; i < len; i++) {
					callback.call(scope, collection[i], i, collection);
				}
			}
		}
	};

	/**
	 * Merge defaults with user options
	 * @private
	 * @param {Object} defaults Default settings
	 * @param {Object} options User options
	 * @returns {Object} Merged values of defaults and options
	 */
	var extend = function (defaults, options) {
		var extended = {};
		var blocked = ['__proto__', 'constructor', 'prototype'];
		forEach(defaults, function (value, prop) {
			if(blocked.indexOf(prop) === -1){
				extended[prop] = defaults[prop];
			}
		});
		forEach(options, function (value, prop) {
			if(blocked.indexOf(prop) === -1){
				extended[prop] = options[prop];
			}
		});
		return extended;
	};

	/**
	 * Create inputs
	 * @private
	 */
	var createInput = function(inputObj) {
		var allowedAttributes = ['type', 'id', 'class', 'name', 'placeholder', 'min', 'max', 'minlength', 'maxlength', 'disabled', 'readonly', 'required', 'size', 'multiple', 'value'],
				allowedInputs = ['select', 'checkbox', 'color', 'date', 'datetime-local', 'email', 'month', 'number', 'password', 'radio', 'range', 'search', 'tel', 'text', 'time', 'url', 'week'],
				wrap = document.createElement('div'),
				input;

		if(!inputObj || typeof inputObj !== 'object' || typeof inputObj.type !== 'string' || allowedInputs.indexOf(inputObj.type) === -1){
			return wrap;
		}

		if(inputObj.type && allowedInputs.indexOf(inputObj.type) !== -1){

			var type =  inputObj.type === 'select' ? 'select' : 'input'
			input = document.createElement(type);
			Object.keys(inputObj).forEach( function(key) {
				if(allowedAttributes.indexOf(key) !== -1){
					input.setAttribute(key, String(inputObj[key]));
				}
			});

			if(inputObj.options && inputObj.options.length > 0 && inputObj.type === 'select'){

				inputObj.options.forEach( function(item) {
					var option = document.createElement('option');
					option.textContent = String(item.text);
					option.value = String(item.value);
					
					input.appendChild(option);
				});
			}
		}
		wrap.appendChild(input);

		if(inputObj.label){
			var label = document.createElement('label');
			if(inputObj.for){
				label.setAttribute('for', String(inputObj.for));
			}
			label.textContent = String(inputObj.label);
			input.parentNode.insertBefore(label, input.nextSibling);
		}
		return wrap
	};

	/**
	 * Generates new ID
	 * @private
	 */
	var generateId = function(params) {
		var str = String(params),
			hash = 5381;
		for (var i = 0; i < str.length; i++) {
			hash = ((hash << 5) + hash + str.charCodeAt(i)) | 0;
		}
		return PLUGIN_NAME + '-' + (hash >>> 0).toString(36);
	};

	/**
	 * Checks if is a color
	 * @private
	 */
	var isColor = function(color){
		color = String(color);
		if( color.substring(0,1) == '#' || color.substring(0,3) == 'rgb' || color.substring(0,3) == 'hsl' ){
			return true;
		} else {
			return false;
		}
	};

	/**
	 * Checks if is a Base64 string
	 * @private
	 */
	var safeUrl = function(value, allowData) {
		if(typeof value !== 'string'){
			return null;
		}
		var url = value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
		if(allowData && /^data:image\/(png|jpe?g|gif|webp|svg\+xml)[;,]/i.test(url)){
			return url;
		}
		var a = document.createElement('a');
		a.href = url;
		if(['http:', 'https:', 'blob:'].indexOf(a.protocol) === -1){
			return null;
		}
		return a.href;
	};

	var cssUrl = function(url) {
		return 'url("' + url.replace(/["\\\n\r\f]/g, function(c){ return '\\' + c.charCodeAt(0).toString(16) + ' '; }) + '")';
	};

	var base64Image = function(str) {
		var types = [
			['iVBORw0KGgo', 'png'],
			['/9j/', 'jpeg'],
			['R0lGOD', 'gif'],
			['UklGR', 'webp'],
			['Qk', 'bmp'],
			['PHN2Zy', 'svg+xml'],
			['PD94bWwg', 'svg+xml']
		];
		if(typeof str !== 'string' || str.length % 4 !== 0 || !/^[A-Za-z0-9+\/]+={0,2}$/.test(str)){
			return null;
		}
		for (var i = 0; i < types.length; i++) {
			if(str.indexOf(types[i][0]) === 0){
				return 'data:image/' + types[i][1] + ';base64,' + str;
			}
		}
		return null;
	};

	/**
	 * Displays a log message
	 * @private
	 */
	var Log = function(str) {
		return console.warn('['+PLUGIN_NAME+']', str);
	};

	/**
	 * Drag method of toasts
	 * @private
	 */
	var createDrag = function() {

		var unbind = null;

		var pointX = function(e) {
			return e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
		};

		return {
			move: function(toast, instance, settings, xpos) {

				var opacity,
					opacityRange = 0.3,
					distance = 180;
					
				if(xpos !== 0){
					
					toast.classList.add(PLUGIN_NAME+'-dragged');

					toast.style.transform = 'translateX('+xpos + 'px)';

					opacity = (distance - Math.abs(xpos)) / distance;
					if(opacity < opacityRange){
						var transition = 'fadeOut' + (xpos > 0 ? 'Right' : 'Left');
						instance.hide(extend(settings, { transitionOut: transition, transitionOutMobile: transition }), toast, 'drag');
					}
					toast.style.opacity = opacity;

					if(opacity < opacityRange){

						toast.style.left = xpos+'px';

						toast.parentNode.style.opacity = opacityRange;

						this.stopMoving(toast, null);
					}
				}
			},
			startMoving: function(toast, instance, settings, e) {

				var self = this,
					toastLeft = parseFloat(toast.style.transform.replace('translateX(', '')) || 0,
					offsetX = pointX(e) - toastLeft;

				if(settings.transitionIn){
					toast.classList.remove(settings.transitionIn);
				}
				if(settings.transitionInMobile){
					toast.classList.remove(settings.transitionInMobile);
				}
				toast.style.transition = '';

				var onMove = function(ev) {
					if(ev.cancelable){
						ev.preventDefault();
					}
					self.move(toast, instance, settings, pointX(ev) - offsetX);
				};
				var onEnd = function(ev) {
					self.stopMoving(toast, ev);
				};

				self.unbind();
				document.addEventListener('mousemove', onMove, false);
				document.addEventListener('touchmove', onMove, {passive: false});
				document.addEventListener('mouseup', onEnd, false);
				document.addEventListener('touchend', onEnd, false);
				document.addEventListener('touchcancel', onEnd, false);
				unbind = function() {
					document.removeEventListener('mousemove', onMove, false);
					document.removeEventListener('touchmove', onMove, {passive: false});
					document.removeEventListener('mouseup', onEnd, false);
					document.removeEventListener('touchend', onEnd, false);
					document.removeEventListener('touchcancel', onEnd, false);
				};

			},
			unbind: function() {
				if(unbind){
					unbind();
					unbind = null;
				}
			},
			stopMoving: function(toast, e) {

				this.unbind();

				toast.style.opacity = '';
				toast.style.transform = '';

				if(toast.classList.contains(PLUGIN_NAME+'-dragged')){
					
					toast.classList.remove(PLUGIN_NAME+'-dragged');

					toast.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
					setTimeout(function() {
						toast.style.transition = '';
					}, 400);
				}

			}
		};

	};


	/**
	 * Set settings
	 * @public
	 */
	$iziToast.setSetting = function (ref, option, value) {

		if(typeof $iziToast.children[ref] === 'undefined'){
			Log('invalid ref.');
			return;
		}
		$iziToast.children[ref][option] = value;

	};


	/**
	 * Get settings
	 * @public
	 */
	$iziToast.getSettings = function (ref, option) {

		var settings = $iziToast.children[ref];
		if(typeof settings === 'undefined'){
			return undefined;
		}
		return option ? settings[option] : settings;


	};


	/**
	 * Destroy the current initialization.
	 * @public
	 */
	$iziToast.destroy = function () {

		forEach($iziToast.children, function(settings, ref) {
			if(settings && settings.time){
				clearTimeout(settings.time.TIMER);
			}
		});
		forEach(LISTENERS, function(value, ref) {
			removeListeners(ref);
		});
		forEach(document.querySelectorAll('.'+PLUGIN_NAME+'-overlay'), function(element, index) {
			removeNode(element);
		});

		forEach(document.querySelectorAll('.'+PLUGIN_NAME+'-wrapper'), function(element, index) {
			removeNode(element);
		});

		forEach(document.querySelectorAll('.'+PLUGIN_NAME+'-capsule'), function(element, index) {
			removeNode(element);
		});

		$iziToast.children = {};

		// Reset variables
		CONFIG = {};
	};


	/**
	 * Initialize Plugin
	 * @public
	 * @param {Object} options User settings
	 */
	$iziToast.settings = function (options) {

		var config = extend(CONFIG, options || {});

		// Destroy any existing initializations
		$iziToast.destroy();

		CONFIG = config;
	};


	/**
	 * Building themes functions.
	 * @public
	 * @param {Object} options User settings
	 */
	forEach(THEMES, function (theme, name) {

		$iziToast[name] = function (options) {

			var settings = extend(CONFIG, options || {});
			settings = extend(extend({type: name}, theme), settings || {});

			return $iziToast.show(settings);
		};

	});


	/**
	 * Do the calculation to move the progress bar
	 * @private
	 */
	$iziToast.progress = function (options, $toast, callback) {

		var ref = $toast && $toast.getAttribute ? $toast.getAttribute('data-iziToast-ref') : null;

		if(ref === null || typeof $iziToast.children[ref] === 'undefined'){
			return { start: noop, pause: noop, resume: noop, reset: noop };
		}

		var that = $iziToast,
			settings = extend($iziToast.children[ref], options || {}),
			$elem = $toast.querySelector('.'+PLUGIN_NAME+'-progressbar div');

		var schedule = function(delay) {
			settings.time.TIMER = setTimeout(function() {

				clearTimeout(settings.time.TIMER);

				if(!$toast.classList.contains(PLUGIN_NAME+'-closing')){
					that.hide(settings, $toast, 'timeout');

					if(typeof callback === 'function'){
						callback.apply(that);
					}
				}
			}, delay);
		};


		return {
			start: function() {

				if(typeof settings.time.REMAINING == 'undefined'){

					clearTimeout(settings.time.TIMER);

					$toast.classList.remove(PLUGIN_NAME+'-reseted');

					if($elem !== null){
						$elem.style.transition = 'width '+ settings.timeout +'ms '+settings.progressBarEasing;
						$elem.style.width = '0%';
					}
					settings.time.START = new Date().getTime();
					settings.time.END = settings.time.START + settings.timeout;
					schedule(settings.timeout);


					that.setSetting(ref, 'time', settings.time);
				}
			},
			pause: function() {

				if(typeof settings.time.START !== 'undefined' && !$toast.classList.contains(PLUGIN_NAME+'-paused') && !$toast.classList.contains(PLUGIN_NAME+'-reseted')){

					$toast.classList.add(PLUGIN_NAME+'-paused');

				settings.time.REMAINING = settings.time.END - new Date().getTime();

				clearTimeout(settings.time.TIMER);

				that.setSetting(ref, 'time', settings.time);

				if($elem !== null){
					var computedStyle = window.getComputedStyle($elem),
						propertyWidth = computedStyle.getPropertyValue('width');

					$elem.style.transition = 'none';
					$elem.style.width = propertyWidth;					
				}

				if(typeof callback === 'function'){
					setTimeout(function() {
						callback.apply(that);						
					}, 10);
				}
			}
			},
			resume: function() {

				if(typeof settings.time.REMAINING !== 'undefined'){

					$toast.classList.remove(PLUGIN_NAME+'-paused');

						if($elem !== null){
							$elem.style.transition = 'width '+ settings.time.REMAINING +'ms '+settings.progressBarEasing;
							$elem.style.width = '0%';
						}

						settings.time.END = new Date().getTime() + settings.time.REMAINING;
						schedule(settings.time.REMAINING);


					that.setSetting(ref, 'time', settings.time);

				} else {
					this.start();
				}
			},
			reset: function(){

				clearTimeout(settings.time.TIMER);

				delete settings.time.REMAINING;

				that.setSetting(ref, 'time', settings.time);

				$toast.classList.add(PLUGIN_NAME+'-reseted');

				$toast.classList.remove(PLUGIN_NAME+'-paused');

				if($elem !== null){
					$elem.style.transition = 'none';
					$elem.style.width = '100%';
				}

				if(typeof callback === 'function'){
					setTimeout(function() {
						callback.apply(that);						
					}, 10);
				}
			}
		};

	};


	/**
	 * Close the specific Toast
	 * @public
	 * @param {Object} options User settings
	 */
	$iziToast.hide = function (options, $toast, closedBy) {

		if(typeof $toast === 'string'){
			try {
				$toast = document.querySelector($toast);
			} catch (error) {
				$toast = null;
			}
		}

		if(!$toast || !$toast.getAttribute || $toast.classList.contains(PLUGIN_NAME+'-closing')){
			return;
		}

		var ref = $toast.getAttribute('data-iziToast-ref');

		if(typeof $iziToast.children[ref] === 'undefined'){
			return;
		}

		var that = $iziToast,
			settings = extend($iziToast.children[ref], options || {});
			settings.ref = $iziToast.children[ref].ref;
			settings.closedBy = closedBy || null;

		var time = $iziToast.children[ref].time || {};
		clearTimeout(time.TIMER);
		delete time.REMAINING;
		removeListeners(ref);

		$toast.classList.add(PLUGIN_NAME+'-closing');

		// Overlay
		(function(){

			var $overlay = null;
			forEach(document.querySelectorAll('.'+PLUGIN_NAME+'-overlay'), function(element) {
				var overlayRefs = (element.getAttribute('data-iziToast-ref') || '').split(',');
				if($overlay === null && overlayRefs.indexOf(String(ref)) !== -1){
					$overlay = element;
				}
			});
			if($overlay !== null){
				var refs = $overlay.getAttribute('data-iziToast-ref').split(',');
				var index = refs.indexOf(String(ref));

				if(index !== -1){
					refs.splice(index, 1);			
				}
				$overlay.setAttribute('data-iziToast-ref', refs.join());

				if(refs.length === 0){
					$overlay.classList.remove('fadeIn');
					$overlay.classList.add('fadeOut');
					setTimeout(function() {
						removeNode($overlay);
					}, 700);
				}
			}

		})();

		removeClasses($toast, settings.transitionIn);

		removeClasses($toast, settings.transitionInMobile);

		addClasses($toast, isMobile() ? settings.transitionOutMobile : settings.transitionOut);
		var $capsule = $toast.parentNode;
		if($capsule){
			$capsule.style.height = $capsule.offsetHeight+'px';
			if(!isMobile()){
				$capsule.style.transitionDelay = '0.2s';
			}
		}
		$toast.style.pointerEvents = 'none';

		dispatch('closing', settings);

		setTimeout(function() {

			if($capsule){
				$capsule.style.height = '0px';
				$capsule.style.overflow = '';
			}

			setTimeout(function(){

				var destroyed = typeof $iziToast.children[ref] === 'undefined';

				delete $iziToast.children[ref];

				if($capsule){
					removeNode($capsule);
				}

				if(destroyed){
					return;
				}

				dispatch('closed', settings);

				runCallback(settings.onClosed, [that, settings, $toast, closedBy]);

			}, 1000);
		}, 200);


		runCallback(settings.onClosing, [that, settings, $toast, closedBy]);
	};


	/**
	 * Create and show the Toast
	 * @public
	 * @param {Object} options User settings
	 */
	$iziToast.show = function (options) {

		if(typeof document === 'undefined'){
			return false;
		}

		if(!document.body){
			Log('document.body is not available yet.');
			return false;
		}

		var that = $iziToast;

		// Merge user options with defaults
		var settings = extend(CONFIG, options || {});
			settings = extend(defaults, settings);
			settings.time = {};
			settings.title = toText(settings.title);
			settings.message = toText(settings.message);
			settings.buttons = Array.isArray(settings.buttons) ? settings.buttons : [];
			settings.inputs = Array.isArray(settings.inputs) ? settings.inputs : [];

		if(settings.id === null || settings.id === undefined || settings.id === ''){
			settings.id = generateId(settings.title+settings.message+settings.color);
		}
		settings.id = String(settings.id);

		var $target = null;
		if(settings.target){
			if(typeof settings.target === 'string'){
				try {
					$target = document.querySelector(settings.target);
				} catch (error) {
					$target = null;
				}
			} else if(settings.target.nodeType === 1){
				$target = settings.target;
			}
			if(!$target){
				Log('Target element not found: ' + settings.target);
				return false;
			}
		} else if(POSITIONS.indexOf(settings.position) == -1){
			Log('Incorrect position.\nIt can be › ' + POSITIONS);
			return false;
		}

		var sameId = [];
		forEach(document.querySelectorAll('.'+PLUGIN_NAME), function(element) {
			if(element.id === settings.id && !element.classList.contains(PLUGIN_NAME+'-closing')){
				sameId.push(element);
			}
		});

		if((settings.displayMode === 1 || settings.displayMode == 'once') && sameId.length > 0){
			return false;
		}
		if(settings.displayMode === 2 || settings.displayMode == 'replace'){
			forEach(sameId, function(element) {
				that.hide({}, element, 'replaced');
			});
		}

		settings.ref = new Date().getTime() + Math.floor((Math.random() * 10000000) + 1);

		$iziToast.children[settings.ref] = settings;

		var $DOM = {
			body: document.querySelector('body'),
			overlay: document.createElement('div'),
			toast: document.createElement('div'),
			toastBody: document.createElement('div'),
			toastTexts: document.createElement('div'),
			toastCapsule: document.createElement('div'),
			cover: document.createElement('div'),
			buttons: document.createElement('div'),
			inputs: document.createElement('div'),
			icon: !settings.iconUrl ? document.createElement('i') : document.createElement('img'),
			wrapper: null
		};

		var start = settings.rtl ? 'Right' : 'Left',
			end = settings.rtl ? 'Left' : 'Right';

		$DOM.toast.setAttribute('data-iziToast-ref', settings.ref);
		var urgent = settings.type === 'error' || settings.type === 'warning';
		$DOM.toast.setAttribute('role', urgent ? 'alert' : 'status');
		$DOM.toast.setAttribute('aria-live', urgent ? 'assertive' : 'polite');
		$DOM.toast.setAttribute('aria-atomic', 'true');
		$DOM.toast.appendChild($DOM.toastBody);
		$DOM.toastCapsule.appendChild($DOM.toast);

		// CSS Settings
		(function(){

			$DOM.toast.classList.add(PLUGIN_NAME);
			$DOM.toast.classList.add(PLUGIN_NAME+'-opening');
			$DOM.toastCapsule.classList.add(PLUGIN_NAME+'-capsule');
			$DOM.toastBody.classList.add(PLUGIN_NAME + '-body');
			$DOM.toastTexts.classList.add(PLUGIN_NAME + '-texts');

			addClasses($DOM.toast, isMobile() ? settings.transitionInMobile : settings.transitionIn);

			if(settings.class){
				addClasses($DOM.toast, settings.class);
			}

			if(settings.id){ $DOM.toast.id = settings.id; }

			if(settings.rtl){
				$DOM.toast.classList.add(PLUGIN_NAME + '-rtl');
				$DOM.toast.setAttribute('dir', 'rtl');
			}

			settings.layout = Number(settings.layout) || 1;

			if(settings.layout > 1){ $DOM.toast.classList.add(PLUGIN_NAME+'-layout'+settings.layout); }

			if(settings.balloon){ $DOM.toast.classList.add(PLUGIN_NAME+'-balloon'); }

			if(settings.maxWidth){
				$DOM.toast.style.maxWidth = cssSize(settings.maxWidth);
			}

			if(settings.theme && settings.theme !== 'light') {

				addClasses($DOM.toast, settings.theme, PLUGIN_NAME+'-theme-');
			}

			if(settings.color) { //#, rgb, rgba, hsl
				
				if( isColor(settings.color) ){
					$DOM.toast.style.background = settings.color;
				} else {
					addClasses($DOM.toast, settings.color, PLUGIN_NAME+'-color-');
				}
			}

			if(settings.backgroundColor) {
				$DOM.toast.style.background = settings.backgroundColor;
				if(settings.balloon){
					$DOM.toast.style.borderColor = settings.backgroundColor;				
				}
			}
		})();

		// Cover image
		(function(){
			if(settings.image) {
				$DOM.cover.classList.add(PLUGIN_NAME + '-cover');
				$DOM.cover.style.width = settings.imageWidth + 'px';

				var coverImage = String(settings.image).replace(/ /g,'');
				var coverUrl = base64Image(coverImage) || safeUrl(settings.image, true);
				if(coverUrl){
					$DOM.cover.style.backgroundImage = cssUrl(coverUrl);
				}

				$DOM.toastBody.style['margin' + start] = (settings.imageWidth + 10) + 'px';
				$DOM.toast.appendChild($DOM.cover);
			}
		})();

		// Button close
		(function(){
			if(settings.close){
				
				$DOM.buttonClose = document.createElement('button');
				$DOM.buttonClose.type = 'button';
				$DOM.buttonClose.classList.add(PLUGIN_NAME + '-close');
				$DOM.buttonClose.setAttribute('aria-label', 'Close');
				$DOM.buttonClose.addEventListener('click', function (e) {
					e.stopPropagation();
					var button = e.target;
					that.hide(settings, $DOM.toast, 'button');
				});
				$DOM.toast.appendChild($DOM.buttonClose);
			} else {
				$DOM.toast.style['padding' + end] = '18px';
			}
		})();

		var hovered = false,
			lastTouch = 0,
			isTouchEmulated = function() {
				return new Date().getTime() - lastTouch < 800;
			};

		$DOM.toast.addEventListener('touchstart', function() {
			lastTouch = new Date().getTime();
		}, {passive: true});

		// Progress Bar & Timeout
		(function(){

			if(settings.progressBar){
				$DOM.progressBar = document.createElement('div');
				$DOM.progressBarDiv = document.createElement('div');
				$DOM.progressBar.classList.add(PLUGIN_NAME + '-progressbar');
				$DOM.progressBarDiv.style.background = settings.progressBarColor;
				$DOM.progressBar.appendChild($DOM.progressBarDiv);
				$DOM.toast.appendChild($DOM.progressBar);
			}

			if(settings.timeout && (settings.pauseOnHover || settings.resetOnHover)) {

				var onEnter = settings.resetOnHover ? 'reset' : 'pause',
					onLeave = settings.resetOnHover ? 'start' : 'resume';

				$DOM.toast.addEventListener('mouseenter', function (e) {
					if(isTouchEmulated()){
						return;
					}
					hovered = true;
					that.progress(settings, $DOM.toast)[onEnter]();
				});
				$DOM.toast.addEventListener('mouseleave', function (e) {
					if(!hovered){
						return;
					}
					hovered = false;
					that.progress(settings, $DOM.toast)[onLeave]();
				});
			}
		})();

		// Icon
		(function(){

			if(settings.iconUrl) {

				$DOM.icon.setAttribute('class', PLUGIN_NAME + '-icon');
				var iconUrl = safeUrl(settings.iconUrl, true);
				if(iconUrl){
					$DOM.icon.setAttribute('src', iconUrl);
				}

			} else if(settings.icon) {
				$DOM.icon.setAttribute('class', PLUGIN_NAME + '-icon ' + settings.icon);
				
				if(settings.iconText){
					$DOM.icon.appendChild(document.createTextNode(settings.iconText));
				}
				
				if(settings.iconColor){
					$DOM.icon.style.color = settings.iconColor;
				}				
			}

			if(settings.icon || settings.iconUrl) {

				$DOM.toastBody.style['padding' + start] = '33px';

				$DOM.toastBody.appendChild($DOM.icon);
			}

		})();

		// Title & Message
		(function(){
			if(settings.title.length > 0) {

				$DOM.strong = document.createElement('strong');
				$DOM.strong.classList.add(PLUGIN_NAME + '-title');
				$DOM.strong.textContent = settings.title;
				$DOM.toastTexts.appendChild($DOM.strong);

				if(settings.titleColor) {
					$DOM.strong.style.color = settings.titleColor;
				}
				if(settings.titleSize) {
					$DOM.strong.style.fontSize = cssSize(settings.titleSize);
				}
				if(settings.titleLineHeight) {
					$DOM.strong.style.lineHeight = cssSize(settings.titleLineHeight);
				}
			}

			if(settings.message.length > 0) {

				$DOM.p = document.createElement('p');
				$DOM.p.classList.add(PLUGIN_NAME + '-message');
				$DOM.p.textContent = settings.message;
				$DOM.toastTexts.appendChild($DOM.p);

				if(settings.messageColor) {
					$DOM.p.style.color = settings.messageColor;
				}
				if(settings.messageSize) {
					$DOM.p.style.fontSize = cssSize(settings.messageSize);
				}
				if(settings.messageLineHeight) {
					$DOM.p.style.lineHeight = cssSize(settings.messageLineHeight);
				}
			}

			if(settings.title.length > 0 && settings.message.length > 0) {
				if(settings.rtl || settings.layout !== 2){
					$DOM.strong.style['margin' + end] = '10px';
				}
			}
		})();

		$DOM.toastBody.appendChild($DOM.toastTexts);

		// Inputs
		var $inputs;
		(function(){
			if(settings.inputs.length > 0) {

				$DOM.inputs.classList.add(PLUGIN_NAME + '-inputs');

				forEach(settings.inputs, function (value, index) {

					if(!Array.isArray(value)){
						return;
					}

					var wrap = createInput(value[0]),
						control = wrap.querySelector('input, select');

					wrap.classList.add(PLUGIN_NAME + '-inputs-child');
					$DOM.inputs.appendChild(wrap);

					$inputs = $DOM.inputs.childNodes;

					if(!control){
						return;
					}

					if(value[3]){ // Check if 'focus' param is true
					setTimeout(function() {
						control.focus();
					}, 300);
				}

					if(typeof value[1] === 'string' && typeof value[2] === 'function'){
						control.addEventListener(value[1], function (e) {
							var elements = {
								toast: $DOM.toast,
								currentInput: control,
								buttons: $DOM.buttons,
								inputs: $inputs
							}
							return value[2](that, settings, elements, e);
						});
					}
				});
				$DOM.toastBody.appendChild($DOM.inputs);
			}
		})();

		// Buttons
		(function(){
			if(settings.buttons.length > 0) {

				$DOM.buttons.classList.add(PLUGIN_NAME + '-buttons');

				forEach(settings.buttons, function (value, index) {

					if(!Array.isArray(value)){
						return;
					}

					var btn = document.createElement('button');
							btn.setAttribute('type', 'button');
							btn.textContent = toText(value[0]);
							btn.classList.add(PLUGIN_NAME + '-buttons-child');
					$DOM.buttons.appendChild(btn);

					if(value[2]){ // Check if 'focus' param is true
						setTimeout(function() {
							btn.focus();
						}, 300);
					}

					btn.addEventListener('click', function (e) {
						e.preventDefault();
						e.stopPropagation();
						if(typeof value[1] !== 'function'){
							return;
						}
						var elements = {
							toast: $DOM.toast,
							currentButton: btn,
							buttons: $DOM.buttons,
							inputs: $inputs
						}
						return value[1](that, settings, elements, e);
					});
				});
			}
			$DOM.toastBody.appendChild($DOM.buttons);
		})();

		// Margin adjustments
		(function(){
			if(settings.message.length > 0 && (settings.inputs.length > 0 || settings.buttons.length > 0)) {
				$DOM.p.style.marginBottom = '0';
			}
	
			if(settings.inputs.length > 0 || settings.buttons.length > 0){
				$DOM.toastTexts.style['margin' + end] = '10px';
					if(settings.inputs.length > 0 && settings.buttons.length > 0){
						$DOM.inputs.style['margin' + end] = '8px';
					}
			}
		})();


		// Wrap
		(function(){
			$DOM.toastCapsule.style.visibility = 'hidden';
			setTimeout(function() {
				var H = $DOM.toast.offsetHeight;
				var style = $DOM.toast.currentStyle || window.getComputedStyle($DOM.toast);
				var marginTop = parseInt(style.marginTop) || 0,
					marginBottom = parseInt(style.marginBottom) || 0;


				$DOM.toastCapsule.style.visibility = '';
				$DOM.toastCapsule.style.height = (H+marginBottom+marginTop)+'px';

				setTimeout(function() {
					$DOM.toastCapsule.style.height = 'auto';
					if(settings.target){
						$DOM.toastCapsule.style.overflow = 'visible';
					}
				}, 500);

				if(settings.timeout) {
					var progress = that.progress(settings, $DOM.toast);
					progress.start();
					if(hovered){
						if(settings.resetOnHover){
							progress.reset();
						} else if(settings.pauseOnHover){
							progress.pause();
						}
					}
				}
			}, 100);
		})();

		// Target
		(function(){
			var position = settings.position,
				vertical = position.indexOf('top') === 0 ? 'top' : (position.indexOf('bottom') === 0 ? 'bottom' : '');


			if(settings.target){

				$DOM.wrapper = $target;
				$DOM.wrapper.classList.add(PLUGIN_NAME + '-target');

				if(settings.targetFirst) {
					$DOM.wrapper.insertBefore($DOM.toastCapsule, $DOM.wrapper.firstChild);
				} else {
					$DOM.wrapper.appendChild($DOM.toastCapsule);
				}

			} else {

				position = PLUGIN_NAME+'-wrapper-'+(isMobile() ? (vertical ? vertical+'Center' : 'center') : position);
				$DOM.wrapper = document.querySelector('.' + PLUGIN_NAME + '-wrapper.'+position);

				if(!$DOM.wrapper) {
					$DOM.wrapper = document.createElement('div');
					$DOM.wrapper.classList.add(PLUGIN_NAME + '-wrapper');
					$DOM.wrapper.classList.add(position);
					document.body.appendChild($DOM.wrapper);
				}
				if(vertical === 'top'){
					$DOM.wrapper.insertBefore($DOM.toastCapsule, $DOM.wrapper.firstChild);
				} else {
					$DOM.wrapper.appendChild($DOM.toastCapsule);
				}
			}

			if(!isNaN(settings.zindex)) {
				$DOM.wrapper.style.zIndex = settings.zindex;
			} else {
				Log('Invalid zIndex value.')
			}
		})();

		// Overlay
		(function(){

			if(settings.overlay) {

				if( document.querySelector('.'+PLUGIN_NAME+'-overlay.fadeIn') !== null ){

					$DOM.overlay = document.querySelector('.'+PLUGIN_NAME+'-overlay');
					$DOM.overlay.setAttribute('data-iziToast-ref', $DOM.overlay.getAttribute('data-iziToast-ref') + ',' + settings.ref);


				} else {

					$DOM.overlay.classList.add(PLUGIN_NAME+'-overlay');
					$DOM.overlay.classList.add('fadeIn');
					$DOM.overlay.style.background = settings.overlayColor;
					$DOM.overlay.setAttribute('data-iziToast-ref', settings.ref);
					$DOM.body.appendChild($DOM.overlay);
				}

				if(!isNaN(settings.zindex) && settings.zindex !== null) {
					$DOM.overlay.style.zIndex = settings.zindex-1;
				}


				if(settings.overlayClose) {
					addListener(settings.ref, $DOM.overlay, 'click', function (e) {
						that.hide(settings, $DOM.toast, 'overlay');
					}, false);
				}
			}			
		})();

		// Inside animations
		(function(){
			if(settings.animateInside){
				$DOM.toast.classList.add(PLUGIN_NAME+'-animateInside');
			
				var animationTimes = [200, 100, 300];
				if(settings.transitionIn == 'bounceInLeft' || settings.transitionIn == 'bounceInRight'){
					animationTimes = [400, 200, 400];
				}

				var reveal = function(element, className, delay) {
					setTimeout(function(){
						element.classList.add(className);
					}, delay);
				};

				var revealChildren = function(container) {
					forEach(container.childNodes, function(element, index) {
						reveal(element, 'revealIn', 150 * (index + 1));
					});
				};

				if(settings.title.length > 0) {
					reveal($DOM.strong, 'slideIn', animationTimes[0]);
				}

				if(settings.message.length > 0) {
					reveal($DOM.p, 'slideIn', animationTimes[1]);
				}

				if(settings.icon || settings.iconUrl) {
					reveal($DOM.icon, 'revealIn', animationTimes[2]);
				}

				if(settings.buttons.length > 0 && $DOM.buttons) {
					setTimeout(function(){
						revealChildren($DOM.buttons);
					}, settings.inputs.length > 0 ? 150 : 0);
				}

				if(settings.inputs.length > 0 && $DOM.inputs) {
					revealChildren($DOM.inputs);
				}
			}
		})();

		if(typeof settings.onClick === 'function' && settings.onClick !== noop){
			$DOM.toast.addEventListener('click', function (e) {
				e.stopPropagation();
				settings.onClick.apply(null, [that, settings, $DOM.toast, e]);
			});
		}

		runCallback(settings.onOpening, [that, settings, $DOM.toast]);

		dispatch('opening', settings);

		setTimeout(function() {

			$DOM.toast.classList.remove(PLUGIN_NAME+'-opening');
			$DOM.toast.classList.add(PLUGIN_NAME+'-opened');

			if(typeof $iziToast.children[settings.ref] === 'undefined'){
				return;
			}

			dispatch('opened', settings);

			runCallback(settings.onOpened, [that, settings, $DOM.toast]);
		}, 1000);

		if(settings.drag){
			var drag = createDrag();
			(LISTENERS[settings.ref] = LISTENERS[settings.ref] || []).push(drag.unbind);

			var isControl = function(e) {
				return e.target && e.target.closest && e.target.closest('input, select, textarea, button, a, label');
			};

			$DOM.toast.addEventListener('touchstart', function(e) {
				if(!isControl(e)){
					drag.startMoving(this, that, settings, e);
				}
			}, {passive: true});

			$DOM.toast.addEventListener('mousedown', function(e) {
				if(e.button !== 0 || isControl(e)){
					return;
				}
				e.preventDefault();
				drag.startMoving(this, that, settings, e);
			}, false);
		}

		if(settings.closeOnEscape) {

			addListener(settings.ref, document, 'keyup', function (evt) {
				if(evt.key === 'Escape' || evt.key === 'Esc' || evt.keyCode == 27) {
					that.hide(settings, $DOM.toast, 'esc');
				}
			}, false);
		}

		if(settings.closeOnClick) {
			$DOM.toast.addEventListener('click', function (evt) {
				that.hide(settings, $DOM.toast, 'toast');
			});
		}

		that.toast = $DOM.toast;

		return $DOM.toast;
	};
	

	return $iziToast;
});