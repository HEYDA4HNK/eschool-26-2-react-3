import { ProfileData } from "../schema";


export type Scene =
  | { name: 'idle' }
  | { name: 'success'; data: ProfileData }
  | { name: 'error'; message: string };