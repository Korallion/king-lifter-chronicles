import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {TextInput} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {useStorage} from '../storage/mmkvStorage';
import AppView from '../components/AppView';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import {colors} from '../constants';
import AppScreen from '../components/AppScreen';

const defaultWorkout: Workout = {
  name: 'workout',
  time: Date.now(),
  exercises: [],
  tags: [],
};

export default function AddWorkout() {
  const [workout, setWorkout] = useState(defaultWorkout);

  const [workouts, setWorkouts] = useStorage('workouts', [] as Workout[]);
  const [exerciseHistory, setExerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );
  const [workoutTags, setWorkoutTags] = useStorage(
    'workoutTags',
    [] as string[],
  );
  const [exerciseTags, setExerciseTags] = useStorage(
    'exerciseTags',
    [] as string[],
  );

  const navigation = useNavigation();

  function addWorkout(newWorkout: Workout) {
    const newExerciseHistory = {...exerciseHistory};
    const newExerciseTags = [];
    for (const exercise of newWorkout.exercises) {
      console.log('exercise: ', exercise);
      newExerciseTags.push(...exercise.tags);
      const historyEntry = {
        date: newWorkout.time,
        sets: exercise.sets,
      };
      if (exercise.name in newExerciseHistory) {
        newExerciseHistory[exercise.name].workoutHistory.push(historyEntry);
      } else {
        newExerciseHistory[exercise.name] = {
          name: exercise.name,
          tags: exercise.tags,
          workoutHistory: [historyEntry],
        };
      }
    }
    setWorkoutTags([...new Set([...workoutTags, ...newWorkout.tags])]);
    setExerciseTags([...new Set([...exerciseTags, ...newExerciseTags])]);
    setWorkouts([...workouts, newWorkout]);
    setExerciseHistory(newExerciseHistory);
  }

  function addExercise(exerciseName: string, exerciseTags?: string[]) {
    setWorkout(workout => ({
      ...workout,
      exercises: [
        ...workout.exercises,
        {name: exerciseName, sets: [], tags: exerciseTags ? exerciseTags : []},
      ],
    }));
  }

  return (
    <AppScreen>
      <TextInput
        defaultValue="Workout"
        selectTextOnFocus
        onSubmitEditing={e => {
          setWorkout({...workout, name: e.nativeEvent.text});
        }}
        style={{color: colors.text}}
      />
      <AppButton
        title={'Add tags'}
        onPress={() =>
          navigation.navigate('AddWorkoutTags', {
            chosenTags: workout.tags,
            setCurrentWorkoutTags: (newTags: string[]) => {
              setWorkout({...workout, tags: newTags});
            },
          })
        }
      />
      {workout.tags.map((tag, index) => (
        <AppView key={index}>
          <AppButton
            title={`${tag} X`}
            onPress={() =>
              setWorkout({
                ...workout,
                tags: [
                  ...workout.tags.slice(0, index),
                  ...workout.tags.slice(index + 1),
                ],
              })
            }
          />
        </AppView>
      ))}
      {workout.exercises.map((exercise, index) => (
        <AppView key={index}>
          <AppText>{`Name: ${exercise.name}`}</AppText>
          {exercise.tags.map((tag, i) => (
            <AppText key={i}>{tag}</AppText>
          ))}
          {exercise.sets.map((set, i) => (
            <AppView key={i}>
              <AppText>{`Reps: ${set.reps}`}</AppText>
              <AppText>{`Weight: ${set.weight}`}</AppText>
              <AppButton
                title={'Modify set'}
                onPress={() => {
                  function modifySet(reps: number, weight: number) {
                    const newWorkout = {...workout};
                    const newExercise = {...exercise};
                    newExercise.sets[i] = {reps, weight};
                    newWorkout.exercises[index] = newExercise;
                    setWorkout(newWorkout);
                  }
                  navigation.navigate('AddSet', {
                    addSet: modifySet,
                    defaultReps: set.reps,
                    defaultWeight: set.weight,
                  });
                }}
              />
              <AppButton
                title={'Remove set'}
                onPress={() => {
                  const newWorkout = {...workout};
                  const newExercise = {...exercise};
                  newExercise.sets.splice(i, 1);

                  newWorkout.exercises[index] = newExercise;
                  setWorkout(newWorkout);
                }}
              />
            </AppView>
          ))}
          <AppButton
            title={'Add set'}
            onPress={() => {
              function addSet(reps: number, weight: number) {
                const newWorkout = {...workout};
                const newExercise = {...exercise};
                newExercise.sets.push({reps, weight});
                newWorkout.exercises[index] = newExercise;
                setWorkout(newWorkout);
              }

              let defaultReps: number | undefined = 6;
              let defaultWeight: number | undefined = 0;

              if (exercise.sets.length !== 0) {
                defaultReps = exercise.sets.at(-1)?.reps;
                defaultWeight = exercise.sets.at(-1)?.weight;
              } else if (exercise.name in exerciseHistory) {
                const lastSet =
                  exerciseHistory[exercise.name].workoutHistory.at(-1);
                defaultReps = lastSet?.sets.at(-1)?.reps;
                defaultWeight = lastSet?.sets.at(-1)?.weight;
              }

              navigation.navigate('AddSet', {
                addSet,
                defaultReps,
                defaultWeight,
              });
            }}
          />
        </AppView>
      ))}
      <AppButton
        title={'Add exercise'}
        onPress={() => navigation.navigate('AddExercise', {addExercise})}
      />
      <AppButton
        title={'Save workout'}
        onPress={() => {
          addWorkout(workout);
          navigation.goBack();
        }}
      />
      <AppButton
        title={'Discard workout'}
        onPress={() => navigation.goBack()}
      />
    </AppScreen>
  );
}
