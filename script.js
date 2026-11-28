* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

body {
  background-color: #4632A8;
  color: #FFFFFF;
  min-height: 100vh;
  padding: 16px;
}

.app-container {
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  background: #4E38B8;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.25);
}

.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.nav-link {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  padding-bottom: 4px;
}

.nav-link:hover,
.nav-link.active {
  color: #FFFFFF;
  border-bottom: 2px solid #FFFFFF;
}

.role-badge {
  background: #FFFFFF;
  color: #1E1B2E;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}

h1 {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 6px;
}

h1 span {
  font-style: italic;
}

.subtitle {
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  margin-bottom: 18px;
}

.section-label {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
  font-weight: 700;
}

.add-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  padding: 12px;
  border-radius: 16px;
  margin-bottom: 14px;
}

.add-bar input,
.add-bar select,
.toolbar input,
.toolbar select {
  background: #FFFFFF;
  color: #1A1A1A;
  border: none;
  border-radius: 10px;
  padding: 8px 11px;
  font-size: 13px;
  font-weight: 600;
}

.profiles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.teacher-card {
  background: #614CE0;
  border-radius: 18px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  border: 2px solid transparent;
}

.teacher-card:hover {
  border-color: rgba(255, 255, 255, 0.55);
  background: #6C57EA;
}

.teacher-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.teacher-name {
  font-size: 17px;
  font-weight: 800;
}

.teacher-subject {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.82);
  margin-top: 3px;
}

.del-icon-btn {
  background: rgba(255, 255, 255, 0.14);
  color: #FFD2D2;
  border: none;
  border-radius: 8px;
  width: 26px;
  height: 26px;
  font-weight: 800;
  cursor: pointer;
}

.del-icon-btn:hover {
  background: #FF6B6B;
  color: #FFFFFF;
}

.empty-hint {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.72);
  padding: 10px 4px;
}

.screen {
  display: none;
}

.screen.active {
  display: block;
}

.user-box {
  border: 2px solid rgba(255, 255, 255, 0.65);
  border-radius: 20px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.05);
}

.user-box-label {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 10px;
  font-weight: 700;
}

.user-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 11px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.45);
}

.user-row:last-child {
  border-bottom: none;
}

.user-row-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  font-size: 17px;
  font-weight: 700;
}

.pill-btn {
  background: #FFFFFF;
  color: #141414;
  border: none;
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.pill-btn:hover {
  background: #EFEAFF;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 16px;
}

.cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.menu-card {
  background: #614CE0;
  border-radius: 20px;
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  text-align: center;
  transition: 0.15s;
}

.menu-card:hover {
  background: #6F5AE9;
  transform: translateY(-2px);
}

.card-icon {
  font-size: 28px;
}

.menu-card span {
  font-size: 16px;
  font-weight: 700;
}

.simi-card {
  background: linear-gradient(145deg, #624CE2, #4531A6);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.simi-avatar {
  width: 105px;
  height: 105px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #8A76FF, #4934B5);
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #7E69F5;
}

.simi-screen {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: #0D0F18;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.simi-eye {
  width: 13px;
  height: 7px;
  border-top: 3px solid #A8D8FF;
  border-radius: 50% 50% 0 0;
}

.simi-title {
  font-size: 26px;
  font-weight: 800;
}

.simi-hint {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 4px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
  background: rgba(255, 255, 255, 0.08);
  padding: 12px 14px;
  border-radius: 16px;
}

.toolbar-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.student-card {
  background: #614CE0;
  border-radius: 18px;
  padding: 16px 18px;
  margin-bottom: 12px;
}

.student-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.student-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.avg-badge {
  background: #FFFFFF;
  color: #4632A8;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
}

.grades-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.grade-chip {
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.35);
  padding: 4px 10px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.grade-chip button {
  background: none;
  border: none;
  color: #FFB4B4;
  font-weight: 800;
  cursor: pointer;
}

.grade-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}

.grade-btn {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: none;
  background: #FFFFFF;
  color: #3A2796;
  font-weight: 800;
  cursor: pointer;
}

.grade-btn:hover {
  background: #D8FF72;
  color: #141414;
}

.attendance-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  font-size: 13px;
}

.present {
  background: #A5F386;
  color: #133807;
}

.absent {
  background: #FF8E8E;
  color: #4A0707;
}

/* Картки КТП */
.ktp-card {
  background: #614CE0;
  border-radius: 18px;
  padding: 15px 18px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.ktp-main {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ktp-meta {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.78);
}

.ktp-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ktp-status-btn {
  border: none;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.status-done {
  background: #A5F386;
  color: #133807;
}

.status-current {
  background: #FFE57F;
  color: #3D2B00;
}

.status-planned {
  background: rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
}

@media (max-width: 680px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
