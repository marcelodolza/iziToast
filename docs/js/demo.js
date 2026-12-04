/*$(function(){
(function() {
    if (!String.prototype.startsWith) {
        String.prototype.startsWith = function(searchString, position) {
            position = position || 0;
            return this.substring(position, position + searchString.length) === searchString;
        };
    }

    const urls = [
        'http://izitoast.marcelodolza.com',
        'http://izitoast.dolza.dev'
    ];

    const currentUrl = window.location.href;
    const targetUrl = urls.find(url => currentUrl.startsWith(url));

    if (!targetUrl) window.location.href = urls[0];

    if (window.location !== window.parent.location) {
        const urlOrigin = window.location.origin;
        const iframeTargetUrl = urls.find(url => urlOrigin.startsWith(url));
        if (iframeTargetUrl) {
            window.top.location.href = iframeTargetUrl;
        }
    }
})();
*/

function on(selector, handler) {
  document.querySelectorAll(selector).forEach(function (el) {
    el.addEventListener("click", handler);
  });
}

function scrollToElement(target, duration) {
  if (!target) return;
  var start = window.pageYOffset,
    distance = target.getBoundingClientRect().top,
    begin = null;
  function step(now) {
    if (begin === null) begin = now;
    var progress = Math.min((now - begin) / duration, 1);
    window.scrollTo(
      0,
      start + distance * (0.5 - Math.cos(progress * Math.PI) / 2),
    );
    if (progress < 1) window.requestAnimationFrame(step);
  }
  window.requestAnimationFrame(step);
}

document.addEventListener("DOMContentLoaded", function () {
  var contentSections = document.querySelectorAll(".cd-section");

  updateNavigation();
  window.addEventListener("scroll", updateNavigation, { passive: true });

  on("#cd-vertical-nav a", function (event) {
    event.preventDefault();

    scrollToElement(document.getElementById(this.hash.substring(1)), 600);

    history.pushState({}, "", this.hash);

    document.title = "iziToast - " + this.hash.substring(1);
  });

  on(".touch .cd-nav-trigger", function () {
    var nav = document.querySelector(".touch #cd-vertical-nav");
    if (nav) nav.classList.toggle("open");
  });

  on(".touch #cd-vertical-nav a", function () {
    var nav = document.querySelector(".touch #cd-vertical-nav");
    if (nav) nav.classList.remove("open");
  });

  function updateNavigation() {
    var scrollTop = window.pageYOffset,
      half = window.innerHeight / 2;

    contentSections.forEach(function (section) {
      var link = document.querySelector(
        '#cd-vertical-nav a[href="#' + section.id + '"]',
      );
      if (!link) return;
      var top = section.getBoundingClientRect().top + scrollTop;
      link.classList.toggle(
        "is-selected",
        top - half < scrollTop && top + section.offsetHeight - half > scrollTop,
      );
    });

    var first = document.querySelector(
      ".no-touch #cd-vertical-nav li:nth-child(1) > a",
    );
    document.body.classList.toggle(
      "first-section",
      !!first && first.classList.contains("is-selected"),
    );
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-target-scroll]");
    if (!trigger) return;
    event.preventDefault();
    scrollToElement(
      document.querySelector(trigger.getAttribute("data-target-scroll")),
      1000,
    );
  });

  on(".buttons li a", function () {
    document.querySelectorAll(".buttons li").forEach(function (li) {
      li.classList.remove("active");
    });
    this.parentNode.classList.add("active");
  });

  SyntaxHighlighter.all();
});

//
// CONFIG IZIToast
//

iziToast.settings({
  // closeOnClick: true,
  // closeOnEscape: true,
  close: true,
  progressBar: true,
  progressBarEasing: "ease",
  //displayMode: 2,
  // pauseOnHover: false,
  // zindex: 900,
  // maxWidth: 400,
  // rtl: true,
  // layout: 2,
  // resetOnHover: true,
  imageWidth: 54,
  // balloon: true,
  // target: '.target',
  // icon: 'material-icons',
  // iconText: 'face',
  // animateInside: false,
  // transitionIn: 'flipInX',
  // transitionOut: 'fadeOutLeft',
  // titleSize: 20,
  // titleLineHeight: 20,
  // messageSize: 20,
  // messageLineHeight: 20,
});

/*var myObj = {
    go: function() { alert("go called"); },
    callGo: function(){ this.go(); }
}

iziToast.show({
    title: 'Hey',
    message: 'Welcome!',
    buttons: [
        [ 'Ok', myObj.callGo.bind(myObj) ]
    ]
});
*/

on(".trigger-info", function (event) {
  event.preventDefault();

  iziToast.info({
    id: "info",
    title: "Hello",
    // iconUrl: 'img/star.svg',
    // icon: 'fas fa-check-circle',
    // iconText: 'star',
    // message: 'Welcome!',
    // imageWidth: 70,

    // closeOnClick: true,

    position: "bottomLeft",
    transitionIn: "bounceInRight",
    // rtl: true,
    onOpening: function (instance, settings, toast) {
      console.info("Opening");
    },
    onOpened: function (instance, settings, toast) {
      console.info("Opened");
    },
    onClosing: function (instance, settings, toast, closedBy) {
      console.info("Closing | closedBy: " + closedBy);
    },
    onClosed: function (instance, settings, toast, closedBy) {
      console.info("Closed | closedBy: " + closedBy);
    },
    onClick: function (instance, settings, toast) {
      // console.info('Click | closedBy: ' + closedBy);
      console.warn(instance);
      console.warn(toast);
    },
    /*        buttons: [
            ['YES', function (instance, settings, elements) {

                instance.hide({ transitionOut: 'fadeOut' }, elements.toast);

            }, true],
            ['NO', function (instance, settings, elements) {

                instance.hide({ transitionOut: 'fadeOut' }, elements.toast);

            }]
        ],*/
  });
});
on(".trigger-success", function (event) {
  event.preventDefault();

  iziToast.success({
    id: "success",
    title: "Success",
    message: "Thank you for your visit",
    position: "bottomRight",
    transitionIn: "bounceInLeft",
    // iconText: 'star',
    onOpened: function (instance, settings, toast) {
      // console.info(instance)
    },
    onClosed: function (instance, settings, toast, closedBy) {
      console.info("closedBy: " + closedBy);
    },
  });
});
on(".trigger-warning", function (event) {
  event.preventDefault();

  iziToast.warning({
    id: "warning",
    title: "Warning",
    message: "You forgot important data",
    position: "topLeft",
    // close: false,
    transitionIn: "flipInX",
    transitionOut: "flipOutX",
  });
});
on(".trigger-error", function (event) {
  event.preventDefault();

  iziToast.error({
    id: "error",
    title: "Error",
    message: "Illegal operation",
    position: "topRight",
    transitionIn: "fadeInDown",
  });
});

on(".trigger-progress", function (event) {
  event.preventDefault();

  iziToast.show({
    // backgroundColor: '#ffcbfb',
    progressBar: true,
    // color: 'dark',
    theme: "dark", //
    progressBarColor: "rgb(0, 255, 184)",
    overlay: true,
    displayMode: 1,
    pauseOnHover: false,
    timeout: false,
    message: "Progress control",
    position: "center",
    onOpening: function (instance, settings, toast) {},
    onClick: function (instance, settings, toast, e) {
      // console.info('Click | closedBy: ' + closedBy);
      // console.warn(instance)
      // console.warn(toast)
      // console.warn(e)
      instance.hide({ transitionOut: "fadeOut" }, toast, "button");
      /* instance.hide({
                transitionOut: 'fadeOutUp',
                onClosing: function(instance, settings, toast, closedBy){
                    console.info('closedBy: ' + closedBy); // The return will be: 'closedBy: buttonName'
                }
            }, toast, 'buttonName'); */
    },
    buttons: [
      [
        "START",
        function (instance, settings, elements, e) {
          // console.info(instance)
          // console.info(settings)
          // console.info(instance.getSettings(settings.ref, 'class'))
          // console.info(elements)
          // console.info(e)
          instance.progress({ timeout: 10000 }, elements.toast).start();
        },
        true,
      ],
      [
        "RESET",
        function (instance, settings, elements, e) {
          console.warn("RESET button event: ", e);
          instance.progress({}, elements.toast).reset();
        },
      ],
      [
        "RESUME",
        function (instance, settings, elements, e) {
          instance.progress({ timeout: 10000 }, elements.toast).resume();
        },
      ],
      [
        "PAUSE",
        function (instance, settings, elements, e) {
          instance.progress({ timeout: 10000 }, elements.toast).pause();
        },
      ],
    ],
  });
});

on(".trigger-question", function (event) {
  event.preventDefault();

  iziToast.question({
    drag: false,
    timeout: false,
    close: false,
    overlay: true,
    displayMode: 1,
    id: "question",
    progressBar: true,
    title: "Hey",
    message: "Pick your favorites",
    position: "center",
    inputs: [
      [
        {
          type: "radio",
          name: "theme",
          id: "theme-light",
          value: "light",
          label: "Light",
          for: "theme-light",
        },
        "change",
        function (instance, settings, elements, e) {
          console.info("Theme: " + e.target.value);
        },
        true,
      ],
      [
        {
          type: "radio",
          name: "theme",
          id: "theme-dark",
          value: "dark",
          label: "Dark",
          for: "theme-dark",
        },
        "change",
        function (instance, settings, elements, e) {
          console.info("Theme: " + e.target.value);
        },
      ],
      [
        {
          type: "select",
          name: "language",
          id: "language",
          options: [
            { value: "", text: "Language" },
            { value: "javascript", text: "JavaScript" },
            { value: "typescript", text: "TypeScript" },
          ],
        },
        "change",
        function (instance, settings, elements, e) {
          console.info("Language: " + e.target.value);
        },
      ],
    ],
    buttons: [
      [
        "Confirm",
        function (instance, settings, elements) {
          var theme = elements.toast.querySelector(
              'input[name="theme"]:checked',
            ),
            language = elements.toast.querySelector('select[name="language"]');

          alert(
            "Theme: " +
              (theme ? theme.value : "none") +
              "\nLanguage: " +
              (language.value || "none"),
          );

          instance.hide({ transitionOut: "fadeOut" }, elements.toast, "button");
        },
      ],
    ],
  });
});

on(".trigger-custom1", function (event) {
  event.preventDefault();

  iziToast.show({
    id: "show",
    title: "Hey",
    icon: "icon-drafts",
    class: "custom1",
    displayMode: 2,
    message: "This is a Balloon example with buttons",
    position: "bottomCenter",
    image:
      "https://avatars2.githubusercontent.com/u/2837790?s=460&u=ac9e3e819e3ff93273f7e1f2c4c6d242e641edfe",
    balloon: true,
    buttons: [
      [
        "Photo",
        function (instance, settings, elements) {
          // instance.hide({ transitionOut: 'fadeOutUp' }, elements.toast);

          iziToast.show({
            theme: "dark",
            icon: "icon-photo",
            title: "OK",
            message: "Callback Photo!",
            position: "bottomCenter",
            // iconText: 'star',
          });
        },
        true,
      ],
      [
        "Video",
        function (instance, settings, elements) {
          // instance.hide({ transitionOut: 'fadeOutUp' }, elements.toast);

          iziToast.show({
            theme: "dark",
            icon: "icon-ondemand_video",
            title: "OK",
            message: "Callback Vídeo!",
            position: "bottomCenter",
            // iconText: 'star',
          });
        },
      ],
      [
        "Text",
        function (instance, settings, elements) {
          // instance.hide({ transitionOut: 'fadeOutUp' }, elements.toast);

          iziToast.show({
            theme: "dark",
            icon: "icon-event_note",
            title: "OK",
            message: "Callback Text!",
            position: "bottomCenter",
            // iconText: 'star',
          });
        },
      ],
    ],
  });
});

on(".trigger-inputs", function (event) {
  event.preventDefault();

  iziToast.info({
    timeout: 20000,
    overlay: true,
    displayMode: 1,
    once: true,
    id: "inputs",
    zindex: 999,
    title: "Inputs",
    message: "Examples",
    position: "center",
    drag: false,
    inputs: [
      [
        { type: "checkbox", name: "agree", label: "Agree" },
        "change",
        function (instance, settings, elements, e) {
          console.info(e.target.checked);
        },
      ],
      [
        { type: "text", name: "name", placeholder: "Your name" },
        "keyup",
        function (instance, settings, elements, e) {
          console.info(e.target.value);
        },
        true,
      ],
      [
        { type: "number", name: "age", placeholder: "Your age" },
        "keydown",
        function (instance, settings, elements, e) {
          console.info(e.target.value);
        },
      ],
    ],
  });
});

on(".trigger-custom2", function (event) {
  event.preventDefault();

  iziToast.show({
    id: "haduken",
    theme: "dark",
    icon: "icon-contacts",
    title: "Hey",
    displayMode: 2,
    message: "This is Layout 2 example",
    position: "topCenter",
    transitionIn: "flipInX",
    transitionOut: "flipOutX",
    progressBarColor: "rgb(0, 255, 184)",
    image:
      "https://avatars2.githubusercontent.com/u/2837790?s=460&u=ac9e3e819e3ff93273f7e1f2c4c6d242e641edfe",
    imageWidth: 70,
    layout: 2,
    onClosing: function () {
      console.info("onClosing");
    },
    onClosed: function (instance, settings, toast, closedBy) {
      console.info("Closed | closedBy: " + closedBy);
    },
    iconColor: "rgb(0, 255, 184)",
  });
});

on(".trigger-animInsideFalse", function (event) {
  event.preventDefault();

  iziToast.show({
    title: "Hey",
    icon: "icon-drafts",
    class: "animInsideFalse",
    message: "What would you like to add?",
    position: "bottomCenter",
    animateInside: false,
    image:
      "https://avatars2.githubusercontent.com/u/2837790?s=460&u=ac9e3e819e3ff93273f7e1f2c4c6d242e641edfe",
    buttons: [
      ["Photo", function (instance, settings, elements) {}],
      ["Video", function (instance, settings, elements) {}],
      ["Text", function (instance, settings, elements) {}],
    ],
  });
});

document.addEventListener("iziToast-opening", function (data) {
  // if(data.detail.id == 'haduken'){
  // console.info('EventListener iziToast-opening');
  // }
});

document.addEventListener("iziToast-opened", function (data) {
  // if(data.detail.id == 'haduken'){
  // console.info('EventListener iziToast-opening');
  // }
});

document.addEventListener("iziToast-closing", function (data) {
  // if(data.detail.id == 'haduken'){
  // console.info('EventListener iziToast-closing');
  // console.info(data.detail.closedBy);
  // }
});

document.addEventListener("iziToast-closed", function (data) {
  // if(data.detail.id == 'haduken'){
  // console.info('EventListener iziToast-closed');
  // console.info(data.detail.closedBy);
  // }
});

on(".trigger-bounceInLeft", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "bounceInLeft",
    transitionIn: "bounceInLeft",
    transitionInMobile: "bounceInLeft",
    position: "center",
  });
});

on(".trigger-bounceInRight", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "bounceInRight",
    transitionIn: "bounceInRight",
    transitionInMobile: "bounceInRight",
    position: "center",
  });
});

on(".trigger-bounceInUp", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "bounceInUp",
    transitionIn: "bounceInUp",
    transitionInMobile: "bounceInUp",
    position: "center",
  });
});

on(".trigger-bounceInDown", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "bounceInDown",
    transitionIn: "bounceInDown",
    transitionInMobile: "bounceInDown",
    position: "center",
  });
});

on(".trigger-fadeIn", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "fadeIn",
    transitionIn: "fadeIn",
    transitionInMobile: "fadeIn",
    position: "center",
  });
});

on(".trigger-fadeInDown", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "fadeInDown",
    transitionIn: "fadeInDown",
    transitionInMobile: "fadeInDown",
    position: "center",
  });
});

on(".trigger-fadeInUp", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "fadeInUp",
    transitionIn: "fadeInUp",
    transitionInMobile: "fadeInUp",
    position: "center",
  });
});

on(".trigger-fadeInLeft", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "fadeInLeft",
    transitionIn: "fadeInLeft",
    transitionInMobile: "fadeInLeft",
    position: "center",
  });
});

on(".trigger-fadeInRight", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "fadeInRight",
    transitionIn: "fadeInRight",
    transitionInMobile: "fadeInRight",
    position: "center",
  });
});

on(".trigger-flipInX", function (event) {
  event.preventDefault();

  iziToast.show({
    icon: "icon-style",
    title: "Transition",
    message: "flipInX",
    transitionIn: "flipInX",
    transitionInMobile: "flipInX",
    position: "center",
  });
});

on(".trigger-image", function (event) {
  event.preventDefault();
  iziToast.show({
    image:
      "https://avatars2.githubusercontent.com/u/2837790?s=460&u=ac9e3e819e3ff93273f7e1f2c4c6d242e641edfe",
    theme: "dark",
    icon: "icon-person",
    title: "Hey",
    message: "How are you?",
    position: "center",
    layout: 1,
  });
});

on(".trigger-imageWidth", function (event) {
  event.preventDefault();
  iziToast.show({
    imageWidth: 100,
    image:
      "https://avatars2.githubusercontent.com/u/2837790?s=460&u=ac9e3e819e3ff93273f7e1f2c4c6d242e641edfe",
    theme: "dark",
    icon: "icon-person",
    title: "Hey",
    message: "How are you?",
    position: "center",
    layout: 2,
  });
});

on(".trigger-maxWidth", function (event) {
  event.preventDefault();
  iziToast.success({
    maxWidth: 500,
    position: "center",
    title: "Welcome to the iziToast!",
    message:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum fuga tenetur qui vel nesciunt nihil suscipit ab saepe illum itaque.",
    position: "bottomRight",
    transitionIn: "bounceInLeft",
    // iconText: 'star',
    onOpened: function (instance, settings, toast) {},
    onClosed: function (instance, settings, toast, closedBy) {
      console.info("closedBy: " + closedBy);
    },
  });
});

on(".trigger-layout1", function (event) {
  event.preventDefault();
  iziToast.show({
    title: "Layout 1",
    icon: "icon-palette",
    message: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    position: "center",
    layout: 1,
  });
});
on(".trigger-layout2", function (event) {
  event.preventDefault();
  iziToast.show({
    title: "Layout 2",
    icon: "icon-palette",
    message: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    position: "center",
    layout: 2,
  });
});

on(".trigger-balloon", function (event) {
  event.preventDefault();
  iziToast.show({
    theme: "dark",
    progressBarColor: "#d48d37",
    title: "Balloon",
    icon: "icon-chat_bubble",
    message: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    position: "center",
    balloon: true,
  });
});

on(".trigger-once", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    title: "displayMode",
    message: "'once'",
    position: "bottomLeft",
    displayMode: 1,
    progressBarColor: "rgb(0, 255, 184)",
  });
});

on(".trigger-replace", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    title: "displayMode",
    message: "'replace'",
    position: "bottomRight",
    displayMode: 2,
    progressBarColor: "rgb(0, 255, 184)",
  });
});

on(".trigger-bottomRight", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "bottomRight",
    position: "bottomRight",
  });
});
on(".trigger-bottomLeft", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "bottomLeft",
    position: "bottomLeft",
  });
});
on(".trigger-topRight", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "topRight",
    position: "topRight",
  });
});
on(".trigger-topLeft", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "topLeft",
    position: "topLeft",
  });
});
on(".trigger-topCenter", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "topCenter",
    position: "topCenter",
  });
});
on(".trigger-bottomCenter", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "bottomCenter",
    position: "bottomCenter",
  });
});
on(".trigger-center", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-style",
    title: "Position",
    message: "center",
    position: "center",
  });
});

on(".trigger-show", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-person",
    title: "Hey",
    message: "Welcome!",
    position: "center", // bottomRight, bottomLeft, topRight, topLeft, topCenter, bottomCenter
    progressBarColor: "rgb(0, 255, 184)",
    buttons: [
      [
        "OK",
        function (instance, settings, elements) {
          alert("Hello world!");
        },
        true,
      ], // true to focus
      [
        "Close",
        function (instance, settings, elements) {
          instance.hide(
            {
              transitionOut: "fadeOutUp",
              onClosing: function (instance, settings, toast, closedBy) {
                console.info("closedBy: " + closedBy); // The return will be: 'closedBy: buttonName'
              },
            },
            elements.toast,
            "buttonName",
          );
        },
      ],
    ],
    onOpening: function (instance, settings, toast) {
      console.info("callback opened!");
    },
    onClosing: function (instance, settings, toast, closedBy) {
      console.info("closedBy: " + closedBy); // tells if it was closed by 'drag' or 'button'
    },
  });
});

on(".trigger-pause", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-mouse",
    title: "Pause",
    message: "OnHover",
    position: "center",
    progressBarColor: "rgb(0, 255, 184)",
  });
});

on(".trigger-reset", function (event) {
  event.preventDefault();

  iziToast.show({
    theme: "dark",
    icon: "icon-mouse",
    title: "Reset",
    message: "OnHover",
    position: "center",
    resetOnHover: true,
    progressBarColor: "rgb(0, 255, 184)",
  });
});

on(".trigger-target", function (event) {
  event.preventDefault();

  iziToast.show({
    color: "#fff",
    icon: "icon-style",
    title: "Target",
    message: "Specifying a Target",
    transitionIn: "flipInX",
    transitionInMobile: "flipInX",
    target: ".target-example",
    targetFirst: false,
    progressBarColor: "#d48d37",
  });
});

on(".trigger-iconUrl", function (event) {
  event.preventDefault();

  iziToast.warning({
    id: "iconUrl",
    title: "Favorite!",
    message: "Alternative icon example",
    iconUrl: "img/star.svg",
    position: "center",
  });
});
