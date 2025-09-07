we have 2 servrs one of node nad one for DB
mongoose helps in communication between node and mongodb server

ORM= Object Relational Mapping
ODM= Object Document Mapping

schema is a blueprint of how the data should look like
then we create model on the basis of model we can perform CRUD operations
the model will be created of the plural name you have write (ex: user = users).

CRUD related code or any code related to mongoDb or mongoose will be asynchronous.

in JS asynnchronous code executes after synchronous code.
But if we want that our async code runs first or run in sequence innstead of syncronus code rus first 
then we need to use async await.

to update findOneUpdate (findone, update, {new:true})

find=> will return all that you want and match with you condition and return in array []
findOne=> will return the one matched with your condition and return an object {}