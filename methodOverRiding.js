"use strict";

class Browser2 {
    browserVersion() {
        console.log("You are using the default browser version");
    }
}
class Chrome2 extends Browser2 {
    browserVersion() {
        console.log("You are using the chrome browser with latest version");
    }
}
const browserUsed = new Chrome2();
browserUsed.browserVersion();