 export class Post {
    constructor(title='',
            name=null,
            username=null,
            number=null,
            price=null,
            marka=null,
            model=null,
            numCar=null,
            photo=null,
            created=new Date().toISOString().slice(0,10),
            content=null,
        )
            {
                this.title=title;
                this.name=name;
                this.username=username;
                this.number=number;
                this.price=price;
                this.marka=marka;
                this.model=model;
                this.numCar=numCar;
                this.photo=photo;
                this.created=created;
                this.content=content;
                
            }
}

export class Posthome {
    constructor(title='',
            photo=null,
            created=new Date().toISOString().slice(0,10),
            content=null,
        )
            {
                this.title=title;
                this.photo=photo;
                this.created=created;
                this.content=content;
                
            }
}

