import Paginator from '../common/Paginator/Paginator';
import User from './User';

let Users = ({ currentPage, onPageChanged, totalItemsCount, pageSize, users, ...props }) => {
    console.log('totalItemsCount:', totalItemsCount, 'pageSize:', pageSize, 'currentPage:', currentPage);

    return <div>

        <Paginator currentPage={currentPage} onPageChanged={onPageChanged} totalItemsCount={totalItemsCount} pageSize={pageSize} />
        <div>
            {
                users.map(user => <User user={user}
                    followingInProgress={props.followingInProgress}
                    unfollow={props.unfollow}
                    follow={props.follow}
                    key={user.id} />)
            }
        </div>
    </div>
}

export default Users;