import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './redux/store'
import Launcher from './components/launcher'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
<Provider store={store}>
    <BrowserRouter>
        <Launcher/>
    </BrowserRouter>
</Provider>)
