import Home from '@/pages/home/home.vue';
import Notfound404 from '@/pages/notfound404/notfound404.vue';

const routerList = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: Notfound404,
  }
]

export default routerList;
