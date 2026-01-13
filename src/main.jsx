
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'

import AppLayout from './layout/AppLayout.jsx';

createRoot(document.getElementById('root')).render(
<BrowserRouter>
      <AppLayout/>
</BrowserRouter>
)
