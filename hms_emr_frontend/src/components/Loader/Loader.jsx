import './Loader.css'
const CustomLoader = () => {
    const isOpenSidebar = sessionStorage.getItem('isOpenSidebar')
    return <>
        <div className={`${isOpenSidebar ? 'absRight' : 'absCenter'}`}>
            <div className="loaderPill">
                <div className="loaderPill-anim">
                    <div className="loaderPill-anim-bounce">
                        <div className="loaderPill-anim-flop">
                            <div className="loaderPill-pill"></div>
                        </div>
                    </div>
                </div>
                <div className="loaderPill-floor">
                    <div className="loaderPill-floor-shadow"></div>
                </div>
                <div className="loaderPill-text">Loading...</div>
            </div>
        </div>
    </>
}

export default CustomLoader;