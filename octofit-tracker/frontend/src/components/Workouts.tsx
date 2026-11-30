import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Workout = { title: string; focus?: string; reason?: string };

const loadWorkouts = () => getJson<{ suggestions: Workout[] }>(
  `/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`,
).then((response) => response.suggestions);

export default function Workouts() {
  return (
    <CapabilityCard<Workout>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loadData={loadWorkouts}
      emptyMessage="No workout suggestions available."
      renderItem={(workout) => (
        <>
          <strong>{workout.title}</strong>
          {workout.focus && ` - ${workout.focus}`}
          {workout.reason && `: ${workout.reason}`}
        </>
      )}
    />
  );
}
