import React, { useContext} from 'react'
import { ProductContext } from './Context'
import { Link , NavLink} from 'react-router-dom'
const Nav = () => {
 
  const[products] = useContext(ProductContext)

  let distinct_category =
    products && products.reduce((acc, cur) => [...acc, cur.category], []);
     
     distinct_category = [...new Set(distinct_category)];


     const color = () => {
      return `rgba(${(Math.random() * 255).toFixed(0)}, ${(Math.random() * 255).toFixed(0)}, ${(Math.random() * 255).toFixed(0)}, 0.5)`;
    };
    


  return (
    <>
       
      <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center gap-0.5 py-5">
        <Link
          to={"/cart"}
          className="px-3 py-1 border rounded-2xl border-blue-200 text-blue-600"
        >
          Add To Cart
        </Link>
        <hr className="w-[80%] border-zinc-400 mt-2" />
        <h1 className="text-2xl mb-2 ">Category</h1>
        <div className='flex flex-col gap-2 mt-2'>
          {distinct_category.map((cat, i) => (
            <NavLink
              key={i}
              to={`/?category=${cat}`}
              className="flex items-center gap-2 hover:"
            >
              <span style={{backgroundColor: color()}} className="w-[14px] h-[14px] block rounded-full"></span>
              {cat}
            </NavLink>
          ))}
        </div>
      </nav>
      
    </>
  );
}

export default Nav
