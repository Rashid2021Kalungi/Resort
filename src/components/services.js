import React, { Component } from 'react'
import Title from './Title';
// import {FaHiking,FaCocktail,FaShuttleVan,FaBeer} from 'react-icons/Fa'

export default class services extends Component {
    state={
        services:[
            {
                // icon:<FaCocktail />,
                title:"Free cocktail",
                info: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores rerum ratione natus adipisci praesentium, labore tempora voluptates quos asperiores mollitia consequuntur nemo sunt itaque totam, est esse, nobis exercitationem vel! "

            },
            {
                // icon:<FaShuttleVan />,
                title:"Free Shuttle",
                info: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores rerum ratione natus adipisci praesentium, labore tempora voluptates quos asperiores mollitia consequuntur nemo sunt itaque totam, est esse, nobis exercitationem vel! "

            },
            {
                // icon:<FaBeer />,
                title:"Free Beer",
                info: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores rerum ratione natus adipisci praesentium, labore tempora voluptates quos asperiores mollitia consequuntur nemo sunt itaque totam, est esse, nobis exercitationem vel! "

            },
            {
                // icon:<FaHiking />,
                title:"Endless Hiking",
                info: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores rerum ratione natus adipisci praesentium, labore tempora voluptates quos asperiores mollitia consequuntur nemo sunt itaque totam, est esse, nobis exercitationem vel! "

            }
        ]
    }
  render() {
    return (
      <section className='services'>
            <Title title="services" />
            <div className="services-center">
                {this.state.services.map((item,index) =>{
                    return (<article key={index} className='service'>
                        <h6>{item.title}</h6>
                        <p>{item.info}</p>
                    </article>
                    );
                })}
            </div>
      </section>
    )
  }
}
