import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'learning-tracker-data-v1';

const activities = [
  { id: 'mental-maths', name: 'Mental Maths Warm-up', xp: 10 },
  { id: 'addition', name: 'Addition/Subtraction Practice', xp: 15 },
  { id: 'multiplication', name: 'Multiplication Challenge', xp: 20 },
  { id: 'division', name: 'Division with Real-life Objects', xp: 20 },
  { id: 'reading', name: 'Story Reading', xp: 10 },
  { id: 'vocabulary', name: 'Vocabulary Game', xp: 10 },
  { id: 'journal', name: 'Mini Journal Writing', xp: 15 }
];

const milestones = [
  {
    title: 'Month 1',
    goal: 'Reduce resistance and build excitement',
    checks: [
      'Sits willingly for sessions',
      'Enjoys Maths games',
      'Improved addition confidence',
      'Reads aloud comfortably'
    ]
  },
  {
    title: 'Month 2',
    goal: 'Build confidence and consistency',
    checks: [
      'Improved multiplication tables',
      'Attempts problems independently',
      'Improved mental maths speed',
      'Uses new English words confidently'
    ]
  },
  {
    title: 'Month 3',
    goal: 'Develop strong learning identity',
    checks: [
      'Solves mixed operations confidently',
      'Attempts word problems independently',
      'Reads independently',
      'Feels proud of progress'
    ]
  }
];

const badges = [
  { title: 'Maths Explorer', threshold: 100 },
  { title: 'Consistency Champion', threshold: 250 },
  { title: 'Multiplication Ninja', threshold: 400 },
  { title: 'Reading Superstar', threshold: 600 },
  { title: 'Learning Legend', threshold: 1000 }
];

export default function LearningTrackerApp() {
  const [completed, setCompleted] = useState({});
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [notes, setNotes] = useState('');
  const [celebration, setCelebration] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
      setCompleted(parsed.completed || {});
      setXp(parsed.xp || 0);
      setStreak(parsed.streak || 0);
      setNotes(parsed.notes || '');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completed,
        xp,
        streak,
        notes
      })
    );
  }, [completed, xp, streak, notes]);

  const level = useMemo(() => Math.floor(xp / 100) + 1, [xp]);

  const unlockedBadges = badges.filter((badge) => xp >= badge.threshold);

  const toggleActivity = (activity) => {
    if (completed[activity.id]) return;

    const updated = {
      ...completed,
      [activity.id]: true
    };

    setCompleted(updated);
    setXp((prev) => prev + activity.xp);
    setStreak((prev) => prev + 1);
    setCelebration(true);

    setTimeout(() => {
      setCelebration(false);
    }, 2000);
  };

  const resetDaily = () => {
    setCompleted({});
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl shadow-xl p-8">
          <h1 className="text-5xl font-bold mb-3">Learning Adventure Dashboard</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            Turn Maths and English learning into a joyful daily adventure filled with games, streaks and celebrations.
          </p>
        </div>

        {celebration && (
          <div className="bg-green-500 text-white rounded-2xl p-4 text-center text-xl font-bold animate-pulse">
            Amazing work! XP earned successfully 🎉
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-gray-500 mb-2">Current Level</h2>
            <div className="text-5xl font-bold">{level}</div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-gray-500 mb-2">XP Points</h2>
            <div className="text-5xl font-bold">{xp}</div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-gray-500 mb-2">Daily Streak</h2>
            <div className="text-5xl font-bold">🔥 {streak}</div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-gray-500 mb-2">Badges Earned</h2>
            <div className="text-5xl font-bold">🏆 {unlockedBadges.length}</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-semibold">Daily Learning Activities</h2>
            <button
              onClick={resetDaily}
              className="bg-black text-white px-4 py-2 rounded-xl"
            >
              Reset Daily Tasks
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className={`rounded-2xl p-5 border flex items-center justify-between ${
                  completed[activity.id]
                    ? 'bg-green-100 border-green-300'
                    : 'bg-white'
                }`}
              >
                <div>
                  <div className="font-semibold text-lg">{activity.name}</div>
                  <div className="text-sm text-gray-500">+{activity.xp} XP</div>
                </div>

                <button
                  onClick={() => toggleActivity(activity)}
                  disabled={completed[activity.id]}
                  className={`px-4 py-2 rounded-xl text-white ${
                    completed[activity.id]
                      ? 'bg-green-600'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {completed[activity.id] ? 'Completed' : 'Complete'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {milestones.map((milestone, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-2">{milestone.title}</h2>
              <p className="text-gray-500 mb-4">{milestone.goal}</p>

              <div className="space-y-3">
                {milestone.checks.map((check, idx) => (
                  <label key={idx} className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1 h-5 w-5" />
                    <span>{check}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-3xl font-semibold mb-4">Achievement Badges</h2>

            <div className="space-y-3">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border p-4 flex items-center justify-between ${
                    xp >= badge.threshold
                      ? 'bg-yellow-100 border-yellow-300'
                      : 'bg-gray-50'
                  }`}
                >
                  <span className="font-medium">{badge.title}</span>
                  <span>{badge.threshold} XP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-3xl font-semibold mb-4">Parent Reflection Notes</h2>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write observations about confidence, consistency, interests or improvements..."
              className="w-full h-64 border rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Maths Inspiration Ideas</h2>
            <ul className="space-y-3 list-disc ml-6 text-gray-700">
              <li>Beat Dad Mental Maths Challenge</li>
              <li>Shopping Budget Games</li>
              <li>Dice and Card Arithmetic Games</li>
              <li>Cooking Measurements Maths</li>
              <li>Timed Multiplication Races</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">English Inspiration Ideas</h2>
            <ul className="space-y-3 list-disc ml-6 text-gray-700">
              <li>Story Building Together</li>
              <li>Funny Vocabulary Hunt</li>
              <li>Read Aloud Adventure Stories</li>
              <li>3-line Daily Journal</li>
              <li>Create Family Comic Stories</li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-orange-400 rounded-3xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-3">Deployment Strategy (GitHub Pages)</h2>

          <div className="space-y-4 text-lg opacity-95">
            <p>1. Create a GitHub repository for this project.</p>
            <p>2. Push the React app code to the repository.</p>
            <p>3. Install gh-pages package:</p>
            <div className="bg-black/20 rounded-2xl p-4 font-mono text-sm">
              npm install gh-pages --save-dev
            </div>

            <p>4. Add these scripts to package.json:</p>
            <div className="bg-black/20 rounded-2xl p-4 font-mono text-sm space-y-2">
              <div>"predeploy": "npm run build"</div>
              <div>"deploy": "gh-pages -d build"</div>
            </div>

            <p>5. Add homepage in package.json:</p>
            <div className="bg-black/20 rounded-2xl p-4 font-mono text-sm">
              "homepage": "https://yourgithubusername.github.io/repository-name"
            </div>

            <p>6. Deploy using:</p>
            <div className="bg-black/20 rounded-2xl p-4 font-mono text-sm">
              npm run deploy
            </div>

            <p>
              7. GitHub Pages will automatically host the app for free.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

