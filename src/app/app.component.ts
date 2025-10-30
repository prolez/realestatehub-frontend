import { Component, OnInit } from '@angular/core';
import {
  Location,
  LocationStrategy,
  PathLocationStrategy,
} from '@angular/common';

declare const tarteaucitron: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [
    Location,
    {
      provide: LocationStrategy,
      useClass: PathLocationStrategy,
    },
  ],
})
export class AppComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {
    tarteaucitron.init({
      privacyUrl: '/mentions-legales' /* Privacy policy url */,

      hashtag: '#consentement' /* Open the panel with this hashtag */,
      cookieName: 'consentement' /* Cookie name */,

      orientation: 'popup' /* Banner position (top - bottom) */,

      groupServices: true /* Group services by category */,

      showAlertSmall: false /* Show the small banner on bottom right */,
      cookieslist: true /* Show the cookie list */,

      closePopup: false /* Show a close X on the banner */,

      showIcon: false /* Show cookie icon to manage cookies */,
      //"iconSrc": "", /* Optionnal: URL or base64 encoded image */
      iconPosition:
        'BottomRight' /* BottomRight, BottomLeft, TopRight and TopLeft */,

      adblocker: false /* Show a Warning if an adblocker is detected */,

      DenyAllCta: false /* Show the deny all button */,
      AcceptAllCta: true /* Show the accept all button when highPrivacy on */,
      highPrivacy: true /* HIGHLY RECOMMANDED Disable auto consent */,

      handleBrowserDNTRequest: false /* If Do Not Track == 1, disallow all */,

      removeCredit: true /* Remove credit link */,
      moreInfoLink: true /* Show more info link */,

      useExternalCss:
        true /* If false, the tarteaucitron.css file will be loaded */,
      useExternalJs:
        false /* If false, the tarteaucitron.js file will be loaded */,

      //"cookieDomain": ".my-multisite-domaine.fr", /* Shared cookie for multisite */

      readmoreLink: '' /* Change the default readmore link */,

      mandatory: true /* Show a message about mandatory cookies */,
    });

    tarteaucitron.user.gtagUa = 'G-JDMDMQ09T4';
    // tarteaucitron.user.gtagCrossdomain = ['example.com', 'example2.com'];
    tarteaucitron.user.gtagMore = function () { /* add here your optionnal gtag() */ };
    (tarteaucitron.job = tarteaucitron.job || []).push('gtag');
  }
  onActivate(event) {
    window.scroll(0, 0);
  }
}
