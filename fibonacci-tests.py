import sys
sys.set_int_max_str_digits(0)

# Fibonacci with Memoization (Caching) (Faster and use less memory)
# Takes the previously calculated fibonacci number and stores in memory cache, preventing it from calculating the same number again
def fib_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n;
    
    memo[n] = fib_memo(n-1)+fib_memo(n-2)
    
    return memo[n]

# Pure Fibonacci Calculation (Slower)
# Let the input number be calculated again, making excessive use of the memory
def fib(n):
    if n <= 1:
        return n;
    
    return fib(n-1)+fib(n-2);

# Fast Doubling (O(log n)) (Even Faster) (Returns (Fib(n), Fib(n+1)) )
def fib_fast_doubling(n):
    if n == 0:
        return (0,1);
    
    a, b = fib_fast_doubling(n>>1) # n // 2
    
    c = a * (2*b-a)
    d = a * a+b * b
    
    if n & 1:
        return (d, c+d); # ODD
    else:
        return (c, d); # EVEN

########################################################################################################
########################################################################################################
########################################################################################################

while True:
    # 0: Traditional Fibonacci || 1: Memo Fibonacci
    TYPE = int(input("Calc Type [0: Traditional | 1: Memoization | 2: Fast Doubling]: "));

    # Number for fibonacci
    FIB_NUM = int(input("Number: "));
    
    for i in range(FIB_NUM+1):
        if TYPE == 0:
            print(f"\nFIB({i}) : {fib(i)}")
        elif TYPE == 1:
            print(f"\n[MEMO] FIB({i}) : {fib_memo(i)}")
        else:
          print(f"\n[FD] FIB({i}) : {fib_fast_doubling(i)}")
            
    print("\n\n=============================================\n\n")