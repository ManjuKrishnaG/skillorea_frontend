import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

// Add custom styles only once
if (!document.getElementById("sweetalert-custom-style")) {
  const style = document.createElement("style");
  style.id = "sweetalert-custom-style";
  style.innerHTML = `
    /* Loader styles */
    .custom-loader {
      width: 40px;
      height: 40px;
      border: 3px solid rgba(66, 62, 75, 0.2);
      border-top: 3px solid #423e4b;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0.5rem auto;
    }

    /* Success/Error icon styles */
    .icon-container {
      width: 60px;
      height: 60px;
      margin: 0 auto 0.5rem;
    }

    .icon-svg {
      width: 100%;
      height: 100%;
    }

    .icon-circle {
      stroke-dasharray: 166;
      stroke-dashoffset: 166;
      stroke-width: 2;
      fill: none;
      animation: circleAnim 0.6s ease-out forwards;
    }

    .icon-check {
      stroke-dasharray: 48;
      stroke-dashoffset: 48;
      stroke-width: 2;
      fill: none;
      animation: checkAnim 0.4s 0.6s ease-out forwards;
    }

    .icon-cross {
      stroke-dasharray: 48;
      stroke-dashoffset: 48;
      stroke-width: 2;
      fill: none;
      animation: checkAnim 0.4s 0.6s ease-out forwards;
    }

    /* Animations */
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes circleAnim {
      to { stroke-dashoffset: 0; }
    }

    @keyframes checkAnim {
      to { stroke-dashoffset: 0; }
    }

    /* Popup styling */
    .custom-swal-popup {
      max-width: 300px !important;
      padding: 1.5rem 1rem !important;
      border-radius: 12px !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
    }

    .custom-swal-title {
      font-size: 1.1rem !important;
      font-weight: 600 !important;
      color: #333 !important;
      margin-bottom: 0.5rem !important;
    }

    .custom-swal-html-container {
      font-size: 0.9rem !important;
      color: #555 !important;
      margin-top: 0.5rem !important;
    }

    .alert-message {
      font-weight: 500;
      margin-top: 0.5rem;
    }

    .success-message {
      color: #00a854;
    }

    .error-message {
      color: #f5222d;
    }
  `;
  document.head.appendChild(style);
}

export const sweetLoading = (title = "Processing...") => {
  Swal.fire({
    title,
    html: `<div class="custom-loader"></div>`,
    showConfirmButton: false,
    allowOutsideClick: false,
    background: "#fff",
    customClass: {
      popup: "custom-swal-popup",
      title: "custom-swal-title",
      htmlContainer: "custom-swal-html-container",
    },
  });
};

export const sweetSuccess = (title = "Success!", text = "Operation completed successfully") => {
  Swal.fire({
    title,
    html: `
      <div class="icon-container">
        <svg class="icon-svg" viewBox="0 0 52 52">
          <circle class="icon-circle" cx="26" cy="26" r="25" stroke="#00a854"/>
          <path class="icon-check" stroke="#00a854" d="M14 27l7 7 16-16"/>
        </svg>
      </div>
      <div class="alert-message success-message">${text}</div>
    `,
    showConfirmButton: false,
    timer: 2000,
    background: "#fff",
    customClass: {
      popup: "custom-swal-popup",
      title: "custom-swal-title",
      htmlContainer: "custom-swal-html-container",
    },
  });
};

export const sweetError = (title = "Error!", text = "Something went wrong") => {
  Swal.fire({
    title,
    html: `
      <div class="icon-container">
        <svg class="icon-svg" viewBox="0 0 52 52">
          <circle class="icon-circle" cx="26" cy="26" r="25" stroke="#f5222d"/>
          <path class="icon-cross" stroke="#f5222d" d="M16 16l20 20 M36 16l-20 20"/>
        </svg>
      </div>
      <div class="alert-message error-message">${text}</div>
    `,
    showConfirmButton: false,
    timer: 2000,
    background: "#fff",
    customClass: {
      popup: "custom-swal-popup",
      title: "custom-swal-title",
      htmlContainer: "custom-swal-html-container",
      confirmButton: "custom-swal-confirm",
    },
  });
};