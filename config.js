/*
 * Shared donation page configuration for all jd336 projects.
 * Project-specific values are passed through URL parameters:
 *   ?project=JDEdit
 *   &back=https://github.com/jd336/JDEdit   (optional)
 */
window.DONATE_CONFIG = {
  githubUser: "jd336",
  defaultProject: "",
  paypalEmail: "pcmovie@msn.com",
  paypalTransferUrl: "https://www.paypal.com/myaccount/transfer/homepage",
  qr: {
    wechat: "assets/wechat-qr.jpg",
    alipay: "assets/alipay-qr.jpg"
  }
};