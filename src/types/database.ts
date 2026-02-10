export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      employees: {
        Row: {
          id: string
          employee_id: string
          first_name: string
          last_name: string
          email: string
          phone: string | null
          department: string
          position: string
          date_of_joining: string
          salary: number | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          employee_id: string
          first_name: string
          last_name: string
          email: string
          phone?: string | null
          department: string
          position: string
          date_of_joining: string
          salary?: number | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          employee_id?: string
          first_name?: string
          last_name?: string
          email?: string
          phone?: string | null
          department?: string
          position?: string
          date_of_joining?: string
          salary?: number | null
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
