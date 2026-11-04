/* Cấu hình Firebase cho Delyse House.
 * Bỏ trống (null) thì app dùng tài khoản quản trị nội bộ như cũ.
 * Cách lấy: Firebase Console → ⚙ Project settings → Your apps → Web app → "SDK setup and configuration" → Config.
 * Dán 4 dòng apiKey, authDomain, projectId, appId vào giữa dấu { } bên dưới, ví dụ:
 *
 * window.DELYSE_FIREBASE = {
 *   apiKey: "AIzaSy...",
 *   authDomain: "delyse-house.firebaseapp.com",
 *   projectId: "delyse-house",
 *   appId: "1:1234567890:web:abcdef123456"
 * };
 *
 * Các khóa này được phép công khai (Firebase thiết kế như vậy); quyền truy cập do cài đặt trong Firebase quyết định.
 */
window.DELYSE_FIREBASE = {
  apiKey: "AIzaSyAipTIVzRRZV7u1sIlNXUPFGyRz1UjGnZ8",
  authDomain: "delyse-house.firebaseapp.com",
  projectId: "delyse-house",
  storageBucket: "delyse-house.firebasestorage.app",
  messagingSenderId: "729931987581",
  appId: "1:729931987581:web:3d9526f000333521cf0f14"
};
