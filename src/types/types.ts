export interface LoginForm {
  username: string;
  password: string;
}

export interface SidebarTypes{
    isOpen : boolean
}

export interface TopbarTypes{
    toggleSidebar : () => void,
}


export interface FoodData{
    id: number;
    name: string;
    price: number;
    description: string,
    integrates : string,
    img: string;
}

export interface FoodTypes{

  title : string,
  items : FoodData[],
  id ?: number,

}