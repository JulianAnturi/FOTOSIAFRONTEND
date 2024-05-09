import Cookies from "universal-cookie";
export const helpTourCookie = () => {
  let date = new Date();
  date.setTime(date.getTime() + (12 * 60 * 60 * 1000));
  let expires = "; expires=" + date.toUTCString();
  document.cookie = "help=true" + expires + "; path=/";
}

export const cookies = new Cookies();