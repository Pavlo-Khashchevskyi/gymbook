# Gymbook — Data Model

UserRole: 'admin' | 'trainer' | 'client'

## User
- _id: ObjectId (auto)
- email: string, unique
- passwordHash: string
- firstName: string
- lastName: string
- role: UserRole
- isActive: boolean, default: true
- trainerId: ObjectId | null, User → (trainer), only for clients
- createdAt: Date (automatically managed by Mongoose)
- updatedAt: Date (automatically managed by Mongoose)

## Invite
- _id: ObjectId (auto)
- role: UserRole, 'trainer' | 'client'
- token: string, unique, random
- createdBy: ObjectId → User
- expiresAt: Date
- usedAt: Date | null, default: null, set by our code on registration
- createdAt: Date (automatically managed by Mongoose)

## WorkoutPlan
- _id: ObjectId (auto)
- title: string, required, trim
- trainerId: ObjectId → User (trainer), author, only they can edit
- clientId: ObjectId → User (client), recipient, visible only to them and the trainer
- exercises: Exercise[], at least 1
- createdAt: Date (automatically managed by Mongoose)
- updatedAt: Date (automatically managed by Mongoose)

### Exercise (embedded in WorkoutPlan)
- name: string
- sets: number, integer, min 1
- reps: number, integer, min 1
- weight: number | undefined, kg, min 0, optional
- notes: string | undefined, optional