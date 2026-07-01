#!/bin/bash
set -e

echo "=== Anxiety Relief — Deployment Script ==="
echo ""

# Step 1: Update system
echo "[1/5] Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Step 2: Install Docker if not present
if ! command -v docker &> /dev/null; then
    echo "[2/5] Installing Docker..."
    sudo apt install -y ca-certificates curl gnupg
    sudo install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    sudo chmod a+r /etc/apt/keyrings/docker.gpg
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
    sudo apt update
    sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
    sudo usermod -aG docker $USER
    echo "Docker installed. You may need to log out and back in for group changes."
else
    echo "[2/5] Docker already installed, skipping."
fi

# Step 3: Build and start containers
echo "[3/5] Building and starting containers..."
docker compose up -d --build

# Step 4: Wait for MongoDB to be ready
echo "[4/5] Waiting for MongoDB to be ready..."
sleep 5

# Step 5: Seed the database
echo "[5/5] Seeding the database..."
docker compose exec app node -e "
const mongoose = require('mongoose');
const TechniqueSchema = new mongoose.Schema({
  title: String, slug: { type: String, unique: true }, category: String,
  shortDescription: String, instructions: [String], duration: String,
  difficulty: String, icon: String
});
const Technique = mongoose.model('Technique', TechniqueSchema);
const techniques = [
  { title: 'Box Breathing', slug: 'box-breathing', category: 'breathing', shortDescription: 'A simple 4-4-4-4 pattern used by Navy SEALs to stay calm under pressure.', instructions: ['Sit comfortably with your back straight and feet flat on the floor.','Breathe in slowly through your nose for 4 seconds.','Hold your breath for 4 seconds.','Exhale slowly through your mouth for 4 seconds.','Hold your breath again for 4 seconds.','Repeat for 4-5 cycles, or until you feel calmer.'], duration: '5 minutes', difficulty: 'beginner', icon: '🔲' },
  { title: '4-7-8 Breathing', slug: '4-7-8-breathing', category: 'breathing', shortDescription: 'Dr. Andrew Weil relaxing breath technique to reduce anxiety and aid sleep.', instructions: ['Place the tip of your tongue against the ridge behind your upper front teeth.','Exhale completely through your mouth, making a whoosh sound.','Close your mouth and inhale quietly through your nose for 4 seconds.','Hold your breath for 7 seconds.','Exhale completely through your mouth for 8 seconds.','Repeat the cycle 3-4 times.'], duration: '5 minutes', difficulty: 'beginner', icon: '🌙' },
  { title: 'Diaphragmatic Breathing', slug: 'diaphragmatic-breathing', category: 'breathing', shortDescription: 'Deep belly breathing that activates your body relaxation response.', instructions: ['Lie down or sit comfortably. Place one hand on your chest and one on your belly.','Breathe in slowly through your nose, feeling your belly rise while your chest stays still.','Exhale slowly through pursed lips, feeling your belly fall.','Focus on making your exhale longer than your inhale.','Continue for 5-10 minutes, keeping the rhythm slow and steady.'], duration: '5-10 minutes', difficulty: 'beginner', icon: '🫁' },
  { title: '5-4-3-2-1 Grounding', slug: '5-4-3-2-1-grounding', category: 'grounding', shortDescription: 'Use your five senses to anchor yourself in the present moment.', instructions: ['Pause and take a slow, deep breath.','Name 5 things you can SEE around you.','Name 4 things you can TOUCH or feel physically.','Name 3 things you can HEAR right now.','Name 2 things you can SMELL.','Name 1 thing you can TASTE.','Take another deep breath and notice how you feel.'], duration: '5 minutes', difficulty: 'beginner', icon: '🌍' },
  { title: 'Progressive Muscle Relaxation', slug: 'progressive-muscle-relaxation', category: 'pmr', shortDescription: 'Systematically tense and release muscle groups to melt away physical tension.', instructions: ['Find a quiet, comfortable space. Sit or lie down.','Start with your hands — clench your fists tightly for 5 seconds.','Release and notice the contrast between tension and relaxation for 10 seconds.','Move to your upper arms, then shoulders, face, chest, stomach, thighs, and feet.','For each group: tense for 5 seconds, then release for 10 seconds.','After completing all groups, take a few deep breaths and enjoy the full-body relaxation.'], duration: '15-20 minutes', difficulty: 'beginner', icon: '💆' },
  { title: 'Guided Journaling', slug: 'guided-journaling', category: 'journaling', shortDescription: 'Write through your feelings with thoughtful prompts designed to process anxiety.', instructions: ['Find a quiet space and open the journaling tool.','Read the prompt and sit with it for a moment before writing.','Write freely without judging or editing. There are no wrong answers.','If a prompt does not resonate, skip to a new one.','After writing, re-read what you wrote. Notice any patterns or insights.','Your entries are saved locally on your device for privacy.'], duration: '10-15 minutes', difficulty: 'beginner', icon: '📝' },
  { title: 'Guided Meditation', slug: 'guided-meditation', category: 'meditation', shortDescription: 'A timed meditation with gentle prompts to guide your awareness.', instructions: ['Choose a duration that fits your schedule (3, 5, or 10 minutes).','Sit comfortably with your eyes closed or gaze soft.','Follow the guided prompts as they appear.','When your mind wanders, gently return to the guidance without judgment.','At the end, take a moment to notice how you feel before opening your eyes.'], duration: '3-10 minutes', difficulty: 'beginner', icon: '🧘' },
  { title: 'CBT Thought Reframing', slug: 'cbt-thought-reframing', category: 'cbt', shortDescription: 'Challenge and reframe anxious thoughts using cognitive behavioral therapy techniques.', instructions: ['Notice an anxious thought and write it down exactly as it appears.','Identify the cognitive distortion (catastrophizing, all-or-nothing thinking, etc.).','Challenge the thought using evidence-based questions.','Write a more balanced, realistic version of the thought.','Notice how the reframed thought feels compared to the original.','Practice this regularly to build the habit of catching distorted thinking.'], duration: '10-15 minutes', difficulty: 'intermediate', icon: '💡' }
];
mongoose.connect('mongodb://mongo:27017/anxiety-relief').then(async () => {
  await Technique.deleteMany({});
  await Technique.insertMany(techniques);
  console.log('Seeded ' + techniques.length + ' techniques');
  mongoose.disconnect();
}).catch(e => { console.error(e); process.exit(1); });
"

echo ""
echo "=== Deployment complete! ==="
echo "Your app is running at: http://$(curl -s ifconfig.me):3000"
echo ""
