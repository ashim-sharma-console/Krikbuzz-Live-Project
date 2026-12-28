import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BellRing,
  Check,
  ChevronRight,
  CircleHelp,
  Globe2,
  LockKeyhole,
  LogOut,
  Mail,
  Monitor,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import "./Settings.css";

const PREFERENCES_KEY = "krikbuzzSettings";

const DEFAULT_PREFERENCES = {
  matchAlerts: true,
  wicketAlerts: true,
  communityAlerts: false,
  emailUpdates: false,
  language: "English",
  scoreFormat: "Traditional",
  profileVisibility: "Community",
};

const settingsSections = [
  { id: "account", label: "Account", icon: UserRound, description: "Your profile details" },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal, description: "Personalize your experience" },
  { id: "notifications", label: "Notifications", icon: BellRing, description: "Choose what you hear about" },
  { id: "privacy", label: "Privacy & security", icon: ShieldCheck, description: "Manage your account safety" },
];

const readPreferences = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      throw new Error("Stored settings must be an object");
    }
    return { ...DEFAULT_PREFERENCES, ...saved };
  } catch (error) {
    console.error("Unable to read saved settings:", error);
    return DEFAULT_PREFERENCES;
  }
};

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Unable to read the signed-in user:", error);
    return null;
  }
};

const SettingToggle = ({ title, description, checked, onChange }) => (
  <div className="setting-toggle-row">
    <div>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
    <button
      type="button"
      className={`setting-switch ${checked ? "is-on" : ""}`}
      role="switch"
      aria-checked={checked}
      aria-label={title}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  </div>
);

const Settings = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("account");
  const [preferences, setPreferences] = useState(readPreferences);
  const [saveState, setSaveState] = useState("saved");
  const user = readUser();
  const displayName = user?.name || user?.fullName || "Cricket Fan";
  const email = user?.email || "No email available";
  const initials = displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const activeDetails = settingsSections.find((section) => section.id === activeSection);
  const ActiveIcon = activeDetails?.icon || UserRound;

  useEffect(() => {
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  }, [preferences]);

  const updatePreference = (key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }));
    setSaveState("saving");
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <main className="settings-page">
      <header className="settings-topbar">
        <Link to="/dashboard" className="settings-back">
          <ArrowLeft size={17} />
          <span>Back to dashboard</span>
        </Link>
        <div className="settings-brand">
          <span className="settings-brand-mark"><Radio size={18} /></span>
          <strong>Krik<span>buzz</span></strong>
        </div>
        <span className="settings-topbar-label">ACCOUNT CENTER</span>
      </header>

      <div className="settings-content">
        <div className="settings-heading">
          <div>
            <div className="settings-eyebrow"><SlidersHorizontal size={14} /> YOUR SPACE, YOUR RULES</div>
            <h1>Settings</h1>
            <p>Manage your profile and tailor your Krikbuzz experience.</p>
          </div>
          <div className={`settings-save-state ${saveState}`}>
            {saveState === "error" ? <CircleHelp size={15} /> : <Check size={15} />}
            {saveState === "error" ? "Could not save" : saveState === "saving" ? "Saving..." : "Saved on this device"}
          </div>
        </div>

        <div className="settings-layout">
          <aside className="settings-navigation">
            <div className="settings-user-card">
              <div className="settings-avatar">{initials || "F"}</div>
              <div>
                <strong>{displayName}</strong>
                <span>Cricket fan</span>
              </div>
              <span className="settings-member-dot" />
            </div>

            <p className="settings-nav-label">SETTINGS</p>
            <nav aria-label="Settings sections">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    type="button"
                    className={`settings-nav-item ${activeSection === section.id ? "active" : ""}`}
                    onClick={() => setActiveSection(section.id)}
                  >
                    <Icon size={18} />
                    <span>{section.label}</span>
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </nav>

            <div className="settings-help-card">
              <span><CircleHelp size={17} /></span>
              <strong>Need a hand?</strong>
              <p>We’re here to help you get the most out of every match.</p>
              <Link to="/fan-chat">Visit FanChat <ChevronRight size={14} /></Link>
            </div>

            <button type="button" className="settings-logout" onClick={handleLogout}>
              <LogOut size={17} />
              Sign out
            </button>
          </aside>

          <section className="settings-panel">
            <div className="settings-panel-heading">
              <span className="settings-panel-icon"><ActiveIcon size={19} /></span>
              <div>
                <h2>{activeDetails?.label}</h2>
                <p>{activeDetails?.description}</p>
              </div>
            </div>

            {activeSection === "account" && (
              <div className="settings-section-content">
                <div className="settings-profile-banner">
                  <div className="settings-profile-avatar">{initials || "F"}</div>
                  <div>
                    <span className="settings-profile-label">YOUR KRIKBUZZ PROFILE</span>
                    <h3>{displayName}</h3>
                    <p>Member account · Cricket community</p>
                  </div>
                  <span className="settings-verified"><ShieldCheck size={14} /> Active</span>
                </div>

                <div className="settings-group">
                  <div className="settings-group-heading">
                    <div><h3>Personal information</h3><p>Details connected to your account.</p></div>
                  </div>
                  <div className="settings-info-grid">
                    <div className="settings-info-item">
                      <span><UserRound size={16} /> Full name</span>
                      <strong>{displayName}</strong>
                    </div>
                    <div className="settings-info-item">
                      <span><Mail size={16} /> Email address</span>
                      <strong>{email}</strong>
                    </div>
                    <div className="settings-info-item">
                      <span><ShieldCheck size={16} /> Account type</span>
                      <strong>{user?.role || "Fan"}</strong>
                    </div>
                    <div className="settings-info-item">
                      <span><LockKeyhole size={16} /> Password</span>
                      <strong>••••••••••</strong>
                    </div>
                  </div>
                </div>

                <div className="settings-note">
                  <LockKeyhole size={17} />
                  <p>Profile editing and password changes aren’t available yet. Your account details are shown securely from your current session.</p>
                </div>
              </div>
            )}

            {activeSection === "preferences" && (
              <div className="settings-section-content">
                <div className="settings-group">
                  <div className="settings-group-heading">
                    <div><h3>Match experience</h3><p>Choose how cricket updates appear across your dashboard.</p></div>
                    <Monitor size={18} />
                  </div>
                  <label className="settings-select-row">
                    <span><strong>Score display</strong><small>Pick the score format you find easiest to read.</small></span>
                    <select value={preferences.scoreFormat} onChange={(event) => updatePreference("scoreFormat", event.target.value)}>
                      <option>Traditional</option>
                      <option>Compact</option>
                    </select>
                  </label>
                  <label className="settings-select-row">
                    <span><strong>Language</strong><small>Choose your preferred interface language.</small></span>
                    <select value={preferences.language} onChange={(event) => updatePreference("language", event.target.value)}>
                      <option>English</option>
                      <option>বাংলা</option>
                    </select>
                  </label>
                </div>

                <div className="settings-group">
                  <div className="settings-group-heading">
                    <div><h3>Privacy</h3><p>Control what other fans can see about you.</p></div>
                    <Globe2 size={18} />
                  </div>
                  <label className="settings-select-row">
                    <span><strong>Profile visibility</strong><small>Choose who can see your community profile.</small></span>
                    <select value={preferences.profileVisibility} onChange={(event) => updatePreference("profileVisibility", event.target.value)}>
                      <option>Community</option>
                      <option>Private</option>
                    </select>
                  </label>
                </div>
              </div>
            )}

            {activeSection === "notifications" && (
              <div className="settings-section-content">
                <div className="settings-group">
                  <div className="settings-group-heading">
                    <div><h3>Match notifications</h3><p>Stay close to the moments that matter.</p></div>
                    <Radio size={18} />
                  </div>
                  <SettingToggle
                    title="Live match alerts"
                    description="Get notified when a followed match begins."
                    checked={preferences.matchAlerts}
                    onChange={(value) => updatePreference("matchAlerts", value)}
                  />
                  <SettingToggle
                    title="Wicket and milestone alerts"
                    description="Hear about wickets, boundaries and big milestones."
                    checked={preferences.wicketAlerts}
                    onChange={(value) => updatePreference("wicketAlerts", value)}
                  />
                </div>

                <div className="settings-group">
                  <div className="settings-group-heading">
                    <div><h3>Community updates</h3><p>Choose whether to receive updates outside match day.</p></div>
                    <BellRing size={18} />
                  </div>
                  <SettingToggle
                    title="FanChat activity"
                    description="Receive updates about activity in your cricket rooms."
                    checked={preferences.communityAlerts}
                    onChange={(value) => updatePreference("communityAlerts", value)}
                  />
                  <SettingToggle
                    title="Email newsletter"
                    description="Occasional product and cricket community news."
                    checked={preferences.emailUpdates}
                    onChange={(value) => updatePreference("emailUpdates", value)}
                  />
                </div>
              </div>
            )}

            {activeSection === "privacy" && (
              <div className="settings-section-content">
                <div className="settings-security-card">
                  <div className="settings-security-icon"><ShieldCheck size={22} /></div>
                  <div>
                    <span>ACTIVE SESSION</span>
                    <h3>You’re signed in to Krikbuzz</h3>
                    <p>This browser has an active account session. Sign out when using a shared device.</p>
                  </div>
                </div>
                <div className="settings-group settings-security-row">
                  <div>
                    <h3>Current session</h3>
                    <p>This browser is currently signed in to Krikbuzz Live.</p>
                  </div>
                  <span className="settings-session-status"><i /> Active now</span>
                </div>
                <button type="button" className="settings-danger-action" onClick={handleLogout}>
                  <LogOut size={17} />
                  Sign out of this account
                </button>
              </div>
            )}

            <footer className="settings-panel-footer">
              <span>Preferences are stored in this browser.</span>
              <span><LockKeyhole size={13} /> Private to your device</span>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Settings;
