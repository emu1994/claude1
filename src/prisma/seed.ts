import { PrismaClient, ExerciseCategory } from '@prisma/client';

const prisma = new PrismaClient();

const systemExercises = [
  // Weight training
  { name: 'ベンチプレス', category: ExerciseCategory.weight, muscleGroup: '大胸筋' },
  { name: 'スクワット', category: ExerciseCategory.weight, muscleGroup: '大腿四頭筋' },
  { name: 'デッドリフト', category: ExerciseCategory.weight, muscleGroup: '脊柱起立筋' },
  { name: 'ショルダープレス', category: ExerciseCategory.weight, muscleGroup: '三角筋' },
  { name: 'ラットプルダウン', category: ExerciseCategory.weight, muscleGroup: '広背筋' },
  { name: 'バーベルロウ', category: ExerciseCategory.weight, muscleGroup: '広背筋' },
  { name: 'アームカール', category: ExerciseCategory.weight, muscleGroup: '上腕二頭筋' },
  { name: 'トライセプスエクステンション', category: ExerciseCategory.weight, muscleGroup: '上腕三頭筋' },
  { name: 'レッグプレス', category: ExerciseCategory.weight, muscleGroup: '大腿四頭筋' },
  { name: 'チンアップ', category: ExerciseCategory.weight, muscleGroup: '広背筋' },
  // Cardio
  { name: 'トレッドミル', category: ExerciseCategory.cardio, muscleGroup: null },
  { name: 'エアロバイク', category: ExerciseCategory.cardio, muscleGroup: null },
  { name: 'エリプティカル', category: ExerciseCategory.cardio, muscleGroup: null },
  { name: 'ローイングマシン', category: ExerciseCategory.cardio, muscleGroup: null },
  { name: '縄跳び', category: ExerciseCategory.cardio, muscleGroup: null },
  // Running
  { name: 'ランニング', category: ExerciseCategory.running, muscleGroup: null },
  { name: 'ウォーキング', category: ExerciseCategory.running, muscleGroup: null },
  { name: 'トレイルラン', category: ExerciseCategory.running, muscleGroup: null },
];

async function main() {
  console.log('Seeding exercises...');
  for (const exercise of systemExercises) {
    await prisma.exercise.upsert({
      where: { id: 0 },
      update: {},
      create: {
        name: exercise.name,
        category: exercise.category,
        muscleGroup: exercise.muscleGroup,
        userId: null,
        isDeleted: false,
      },
    });
  }
  console.log(`Seeded ${systemExercises.length} exercises.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
