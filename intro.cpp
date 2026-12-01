#include<iostream>
#include<cstdlib>
#include<ctime>
#include<string>

using namespace std;

int main(){
    string name;
    cout<< "=== NUMBER GUESSING GAME==="<<endl;
    cout<<"Enter Your Name..."<<endl;
    cin>>name;
    cout<<"welcome "<<name<<endl;
    cout<<" I have selected a number between 1 and 100."<<endl;

    int secretNumber;
     srand(time(0));
     secretNumber=rand()% 100 +1;

     int guess;
     int attempts=0;

     do{
        cout<<"Enter Your Guess :";
     cin>>guess;
     cout<<guess<<endl;
     attempts++;

    if(guess>secretNumber){
        cout<<"Too high! Try again. "<<endl; 
    }
    else if(guess<secretNumber){
        cout<<"Too low! Try again. "<<endl;
    }
    else{
        cout<<"Congratulations! You Won !"<<endl;
    }
    }while(guess!= secretNumber && attempts < 7);

    if(guess != secretNumber){
        cout<<"==GAME OVER=="<<endl;
        cout<< "Correct no. was "<<secretNumber<<endl;
    }
    else{
    cout<<"Player : "<<name<<endl;
    cout<<"Attempts : "<<attempts<<endl;
    }
    return 0;
}