export function render({ authUser, data, heading, esc }) {
  const initials = (authUser?.name || 'NA').split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const avatar = authUser?.avatarData
    ? `<img src="${esc(authUser.avatarData)}" alt="Profile photo" />`
    : `<span>${esc(initials)}</span>`;
  return `${heading('Profile & settings', 'Manage your personal details, profile photo and account security.')}
    <div class="profile-settings-grid">
      <section class="panel profile-settings-card">
        <div class="profile-settings-heading"><div><span class="eyebrow">PERSONAL DETAILS</span><h2>Your profile</h2><p>These details appear in your workspace.</p></div></div>
        <div class="profile-photo-row"><div class="profile-photo-large" id="profile-photo-preview">${avatar}</div><div><b>Profile photo</b><p>PNG, JPEG or WebP · up to 10 MB</p><label class="button profile-upload-button">Upload photo<input id="profile-photo-file" type="file" accept="image/png,image/jpeg,image/webp" /></label><button class="text-button profile-remove-photo" type="button" data-action="remove-profile-image" ${authUser?.avatarData ? '' : 'hidden'}>Remove photo</button></div></div>
        <form id="profile-form">
          <label class="form-field"><span>Full name</span><input name="name" value="${esc(authUser?.name || '')}" autocomplete="name" minlength="2" maxlength="100" required /></label>
          <div class="profile-readonly-grid"><label class="form-field"><span>Email address</span><input value="${esc(authUser?.email || '')}" disabled /></label><label class="form-field"><span>Workspace role</span><input value="${esc(authUser?.role || '')}" disabled /></label><label class="form-field"><span>Department</span><input value="${esc(authUser?.department || '')}" disabled /></label></div>
          <label class="form-field"><span>Workspace</span><input value="${esc(data.organization?.name || '')}" disabled /></label>
          <p class="profile-form-message" id="profile-error" role="alert" hidden></p>
          <div class="form-actions"><button class="button primary">Save profile</button></div>
        </form>
      </section>
      <section class="panel profile-settings-card security-card">
        <div class="profile-settings-heading"><span class="security-icon">⌑</span><div><span class="eyebrow">ACCOUNT SECURITY</span><h2>Change password</h2><p>Use at least 10 characters for your new password.</p></div></div>
        <form id="profile-password-form">
          <label class="form-field"><span>Current password</span><input name="currentPassword" type="password" autocomplete="current-password" required /></label>
          <label class="form-field"><span>New password</span><input id="profile-new-password" name="newPassword" type="password" minlength="10" autocomplete="new-password" required /></label>
          <label class="form-field"><span>Confirm new password</span><input id="profile-confirm-password" name="confirmPassword" type="password" minlength="10" autocomplete="new-password" required /></label>
          <p class="profile-form-message" id="password-error" role="alert" hidden></p>
          <div class="form-actions"><button class="button primary">Update password</button></div>
        </form>
        <div class="security-note"><b>Session safety</b><span>Changing your password signs out your other active sessions.</span></div>
      </section>
    </div>`;
}
