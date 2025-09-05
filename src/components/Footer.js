import react from "react";
import { Link } from "react-router-dom";
const Footer =()=>{
    return(<footer class="bg-dark text-light py-4">
    <div class="container text-center">
      <p class="mb-2">Navigations</p>
      <ul class="list-inline">
        <li class="list-inline-item">
          <a href="/" class="text-light text-decoration-none">Home</a>
        </li>
        <li class="list-inline-item">
          <Link to="/basket" class="text-light text-decoration-none">Basket</Link>
        </li>
      </ul>
      <p class="small">© 2025 My Store . All rights reserved.</p>
    </div>
  </footer>)
}
export default Footer;