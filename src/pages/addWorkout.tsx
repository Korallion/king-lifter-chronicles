import {StaticScreenProps, useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {Button, Text, TextInput, View} from 'react-native';
import {ExerciseHistory, Workout} from '../types';
import {MMKVLoader} from 'react-native-mmkv-storage';
import {useStorage} from '../storage/mmkvStorage';

const storage = new MMKVLoader().initialize();

type Props = StaticScreenProps<{
  addWorkout: (workout: Workout) => void;
}>;

const defaultWorkout: Workout = {
  name: 'workout',
  time: Date.now(),
  exercises: [],
  tags: [],
};

export default function AddWorkout({route}: Props) {
  const [workout, setWorkout] = useState(defaultWorkout);
  const [exerciseHistory] = useStorage(
    'exerciseHistory',
    {} as ExerciseHistory,
  );

  const navigation = useNavigation();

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
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <TextInput
        defaultValue="Workout"
        selectTextOnFocus
        onSubmitEditing={e => {
          setWorkout({...workout, name: e.nativeEvent.text});
        }}
      />
      <Button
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
        <View key={index}>
          <Button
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
        </View>
      ))}
      {workout.exercises.map((exercise, index) => (
        <View key={index}>
          <Text>{`Name: ${exercise.name}`}</Text>
          {exercise.tags.map((tag, i) => (
            <Text key={i}>{tag}</Text>
          ))}
          {exercise.sets.map((set, i) => (
            <View key={i}>
              <Text>{`Reps: ${set.reps}`}</Text>
              <Text>{`Weight: ${set.weight}`}</Text>
              <Button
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
              <Button
                title={'Remove set'}
                onPress={() => {
                  const newWorkout = {...workout};
                  const newExercise = {...exercise};
                  newExercise.sets.splice(i, 1);

                  newWorkout.exercises[index] = newExercise;
                  setWorkout(newWorkout);
                }}
              />
            </View>
          ))}
          <Button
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
        </View>
      ))}
      <Button
        title={'Add exercise'}
        onPress={() => navigation.navigate('AddExercise', {addExercise})}
      />
      <Button
        title={'Save workout'}
        onPress={() => {
          route.params.addWorkout(workout);
          navigation.goBack();
        }}
      />
      <Button title={'Discard workout'} onPress={() => navigation.goBack()} />
    </View>
  );
}
