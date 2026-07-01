export const otpEmailTemplate = (otp) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Verify Your Email</title>
  </head>

  <body style="margin:0; padding:0; background:#f1f5f9; font-family:'Segoe UI', Helvetica, Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;">
      <tr>
        <td align="center" style="padding:48px 16px;">

          <table width="420" cellpadding="0" cellspacing="0"
            style="background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.06);">

            <tr>
              <td style="padding:40px 36px; text-align:center;">
                <div style="width:48px; height:48px; background:#4f46e5; border-radius:12px; margin:0 auto 20px auto; line-height:48px; color:#ffffff; font-size:22px; font-weight:700;">
                  U
                </div>

                <h1 style="color:#0f172a; font-size:20px; font-weight:700; margin:0 0 8px 0;">
                  Verify your email
                </h1>

                <p style="color:#64748b; font-size:14px; line-height:1.5; margin:0 0 28px 0;">
                  Use the code below to complete your verification.
                </p>

                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:18px; margin-bottom:20px;">
                  <span style="color:#4338ca; font-size:32px; font-weight:700; letter-spacing:8px;">
                    ${otp}
                  </span>
                </div>

                <p style="color:#94a3b8; font-size:13px; margin:0;">
                  This code expires in 10 minutes.
                </p>
              </td>
            </tr>

            <tr>
              <td style="background:#f8fafc; padding:16px; text-align:center;">
                <p style="color:#94a3b8; font-size:12px; margin:0;">
                  © ${new Date().getFullYear()} userHub
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};
