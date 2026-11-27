import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { PortfolioView } from './components/PortfolioView';
import { RepoExplorerView } from './components/RepoExplorerView';
import { LabsView } from './components/LabsView';
import { ProfileAuditView } from './components/ProfileAuditView';
import { GitPushView } from './components/GitPushView';
import type {
  ActiveTab,
  ApiEvidenceState,
  GitHubApiSummary,
  LinuxSystemProfile,
  StudentProfile,
} from './types/portfolio';
import {
  DEFAULT_API_STATE,
  DEFAULT_LINUX_PROFILE,
  DEFAULT_STUDENT_PROFILE,
  evaluateCapstoneAudit,
  generatePushScript,
  generateRepoFiles,
} from './utils/repoGenerator';
import { downloadRepositoryZip } from './utils/exportZip';

const PROFILE_STORAGE_KEY = 'bablu_capstone_profile_v1';
const LINUX_STORAGE_KEY = 'bablu_capstone_linux_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('portfolio');
  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadStoredJson(PROFILE_STORAGE_KEY, DEFAULT_STUDENT_PROFILE)
  );
  const [linuxProfile, setLinuxProfile] = useState<LinuxSystemProfile>(() =>
    loadStoredJson(LINUX_STORAGE_KEY, DEFAULT_LINUX_PROFILE)
  );
  const [apiState, setApiState] = useState<ApiEvidenceState>(DEFAULT_API_STATE);
  const [exporting, setExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LINUX_STORAGE_KEY, JSON.stringify(linuxProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [linuxProfile]);

  const repoFiles = useMemo(
    () => generateRepoFiles(profile, linuxProfile, apiState),
    [profile, linuxProfile, apiState]
  );

  const auditChecks = useMemo(
    () => evaluateCapstoneAudit(profile, linuxProfile, apiState),
    [profile, linuxProfile, apiState]
  );

  const handleUpdateProfile = (patch: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateLinux = (patch: Partial<LinuxSystemProfile>) => {
    setLinuxProfile((prev) => ({ ...prev, ...patch }));
  };

  const handleResetDefaults = () => {
    setProfile(DEFAULT_STUDENT_PROFILE);
    setLinuxProfile(DEFAULT_LINUX_PROFILE);
  };

  useEffect(() => {
    void handleFetchApis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFetchApis = async () => {
    const username = profile.githubUsername.trim() || 'erby079';
    setApiState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const [ghRes, postsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch('https://jsonplaceholder.typicode.com/posts'),
      ]);

      const ghText = await ghRes.text();
      let ghParsed: Record<string, unknown> | null = null;
      try {
        ghParsed = JSON.parse(ghText);
      } catch {
        ghParsed = null;
      }

      const postsText = await postsRes.text();
      let postsParsed: unknown[] | null = null;
      try {
        const parsed = JSON.parse(postsText);
        if (Array.isArray(parsed)) {
          postsParsed = parsed;
        }
      } catch {
        postsParsed = null;
      }

      const githubSummary: GitHubApiSummary | null =
        ghRes.ok && ghParsed
          ? {
              login: String(ghParsed.login ?? username),
              name: ghParsed.name ? String(ghParsed.name) : null,
              public_repos: Number(ghParsed.public_repos ?? 0),
              followers: Number(ghParsed.followers ?? 0),
              following: Number(ghParsed.following ?? 0),
              created_at: String(ghParsed.created_at ?? ''),
              bio: ghParsed.bio ? String(ghParsed.bio) : null,
              html_url: String(ghParsed.html_url ?? `https://github.com/${username}`),
            }
          : null;

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      setApiState({
        fetchedAt: timestamp,
        githubHttpStatus: ghRes.status,
        githubRawJson: ghParsed ? JSON.stringify(ghParsed, null, 2) : ghText,
        githubSummary,
        postsHttpStatus: postsRes.status,
        postsCount: postsParsed ? postsParsed.length : null,
        postsRawJson: postsParsed ? JSON.stringify(postsParsed, null, 2) : postsText,
        loading: false,
        error:
          !ghRes.ok
            ? `GitHub API returned HTTP ${ghRes.status} for user "${username}". Check the username or rate limits.`
            : !postsRes.ok
              ? `JSONPlaceholder API returned HTTP ${postsRes.status}.`
              : null,
      });
    } catch (err) {
      setApiState((prev) => ({
        ...prev,
        loading: false,
        error:
          err instanceof Error
            ? `Network error while fetching APIs: ${err.message}`
            : 'Unable to reach GitHub or JSONPlaceholder APIs from this browser.',
      }));
    }
  };

  const handleExportZip = async () => {
    setExporting(true);
    setExportMessage(null);
    try {
      const pushScript = generatePushScript(profile, { collectLiveLinuxData: true });
      const filename = await downloadRepositoryZip(profile, repoFiles, pushScript);
      setExportMessage(`Downloaded ${filename} with all 17 repository files, GitHub Profile README, and setup_and_push.sh.`);
      setTimeout(() => setExportMessage(null), 5000);
    } catch (err) {
      setExportMessage(
        err instanceof Error
          ? `Export failed: ${err.message}`
          : 'Export failed while building ZIP.'
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        studentName={profile.name}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onExportZip={handleExportZip}
        exporting={exporting}
      />

      {exportMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print bg-slate-900 text-white text-xs sm:text-sm py-2.5 px-4 text-center"
        >
          {exportMessage}
        </div>
      )}

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'portfolio' && (
          <PortfolioView
            profile={profile}
            auditChecks={auditChecks}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'files' && (
          <RepoExplorerView files={repoFiles} repoName={profile.repoName || 'DeveloperPortfolio'} />
        )}

        {activeTab === 'labs' && (
          <LabsView
            profile={profile}
            linuxProfile={linuxProfile}
            apiState={apiState}
            onUpdateLinux={handleUpdateLinux}
            onFetchApis={handleFetchApis}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileAuditView
            profile={profile}
            auditChecks={auditChecks}
            onUpdateProfile={handleUpdateProfile}
            onResetDefaults={handleResetDefaults}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'push' && (
          <GitPushView
            profile={profile}
            files={repoFiles}
            onExportZip={handleExportZip}
            exporting={exporting}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>
            {profile.name} · {profile.university} · Roll {profile.rollNumber}
          </p>
          <p className="font-mono">
            github.com/{profile.githubUsername}/{profile.repoName}
          </p>
        </div>
      </footer>
    </div>
  );
}
