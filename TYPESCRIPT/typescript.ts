type UserID = number

interface User {
  id : UserID
  fname: string
  lname?: string  //? makes it optional
  contact:{
    email: string
    phn: string
  }
  address:{
    street: string
    pin: number
    city: string
  }
}

class memoryDB{
  private db: Map<UserID, User>  = new Map()

  public insertNewUser(data: User): UserID{
    if (this.db.has(data.id)){
      throw new Error (`the user with id ${data.id} already exists`)
    }

    this.db.set(data.id, data)
    console.log(data)
    return data.id
  }

  public updateExistingUser(id: UserID, updateData: Omit<User, 'id'>){ //omit is used to give the type/interface EXCLUDING the ones given along it. multiple exclusions can be written as Omit<User, 'id' | 'contact'
    if (!this.db.has(id)) throw new Error (`this id does not exist`)

      this.db.set(id , {...updateData, id})
  }
}

const myDB = new memoryDB();

myDB.insertNewUser({
  id: 1,
  fname: "Suyu",
  contact: {
    email: "suyu@gmail.com",
    phn: "99819"
  },
  address: {
    street: "mainroad",
    pin: 92,
    city: "delhi"
  }
})

function twoSum(a: number, b: number): number{
  console.log(a+b);
  return a+b;
  
}

twoSum(5,3)